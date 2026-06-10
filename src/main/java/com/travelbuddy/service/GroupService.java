package com.travelbuddy.service;

import com.travelbuddy.dto.request.CreateGroupRequest;
import com.travelbuddy.dto.response.GroupResponse;
import com.travelbuddy.entity.*;
import com.travelbuddy.enums.GroupStatus;
import com.travelbuddy.enums.JoinRequestStatus;
import com.travelbuddy.exception.BadRequestException;
import com.travelbuddy.exception.NotFoundException;
import com.travelbuddy.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class GroupService {

    private final GroupRepository groupRepository;
    private final GroupMemberRepository groupMemberRepository;
    private final GroupJoinRequestRepository joinRequestRepository;
    private final UserService userService;

    @Transactional
    public GroupResponse createGroup(UUID creatorId, CreateGroupRequest req) {
        User creator = userService.findById(creatorId);
        Group group = Group.builder()
                .name(req.name())
                .description(req.description())
                .destination(req.destination())
                .startDate(req.startDate())
                .endDate(req.endDate())
                .maxMembers(req.maxMembers() != null ? req.maxMembers() : 10)
                .isWomenOnly(req.isWomenOnly() != null && req.isWomenOnly())
                .minBadgeTier(req.minBadgeTier())
                .createdBy(creator)
                .build();
        group = groupRepository.save(group);
        groupMemberRepository.save(GroupMember.builder().group(group).user(creator).role("ADMIN").build());
        return toResponse(group);
    }

    public Page<GroupResponse> searchGroups(String destination, Boolean womenOnly, Pageable pageable) {
        return groupRepository.searchGroups(GroupStatus.OPEN, destination, womenOnly, pageable)
                .map(this::toResponse);
    }

    public GroupResponse getGroup(UUID id) {
        return toResponse(findById(id));
    }

    @Transactional
    public void requestJoin(UUID userId, UUID groupId) {
        Group group = findById(groupId);
        User user = userService.findById(userId);

        if (groupMemberRepository.existsByGroupIdAndUserId(groupId, userId))
            throw new BadRequestException("Already a member");

        joinRequestRepository.findByGroupIdAndUserId(groupId, userId)
                .ifPresent(r -> { throw new BadRequestException("Join request already pending"); });

        joinRequestRepository.save(GroupJoinRequest.builder().group(group).user(user).build());
    }

    public List<GroupJoinRequest> getPendingRequests(UUID groupId) {
        return joinRequestRepository.findByGroupIdAndStatus(groupId, JoinRequestStatus.PENDING);
    }

    @Transactional
    public void resolveJoinRequest(UUID requestId, UUID adminId, boolean approve) {
        GroupJoinRequest req = joinRequestRepository.findById(requestId)
                .orElseThrow(() -> new NotFoundException("Join request not found"));

        boolean isAdmin = groupMemberRepository.findByGroupIdAndUserId(req.getGroup().getId(), adminId)
                .map(m -> "ADMIN".equals(m.getRole())).orElse(false);
        if (!isAdmin) throw new BadRequestException("Only admins can resolve join requests");

        req.setStatus(approve ? JoinRequestStatus.APPROVED : JoinRequestStatus.REJECTED);
        joinRequestRepository.save(req);

        if (approve) {
            groupMemberRepository.save(GroupMember.builder()
                    .group(req.getGroup())
                    .user(req.getUser())
                    .role("MEMBER")
                    .build());
        }
    }

    @Transactional
    public void removeMember(UUID groupId, UUID userId, UUID adminId) {
        boolean isAdmin = groupMemberRepository.findByGroupIdAndUserId(groupId, adminId)
                .map(m -> "ADMIN".equals(m.getRole())).orElse(false);
        if (!isAdmin) throw new BadRequestException("Only admins can remove members");

        GroupMember member = groupMemberRepository.findByGroupIdAndUserId(groupId, userId)
                .orElseThrow(() -> new NotFoundException("Member not found"));
        groupMemberRepository.delete(member);
    }

    public Group findById(UUID id) {
        return groupRepository.findById(id).orElseThrow(() -> new NotFoundException("Group not found: " + id));
    }

    private GroupResponse toResponse(Group g) {
        int members = groupMemberRepository.countByGroupId(g.getId());
        return new GroupResponse(g.getId(), g.getName(), g.getDescription(), g.getDestination(),
                g.getStartDate(), g.getEndDate(), g.getMaxMembers(), members,
                Boolean.TRUE.equals(g.getIsWomenOnly()), g.getMinBadgeTier(),
                g.getStatus(), AuthService.toResponse(g.getCreatedBy()));
    }
}
