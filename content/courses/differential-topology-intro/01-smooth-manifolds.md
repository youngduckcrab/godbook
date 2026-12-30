---
title: 유클리드 공간 안의 매끄러운 다양체
summary: 부분집합 위의 매끄러운 사상과 단위분할을 준비하고, ℝᴺ 안의 매끄러운 다양체와 그 접공간, 다양체 사이의 사상의 미분을 정의한다. 구면과 원환면은 다양체이고 만나는 두 직선과 뾰족한 곡선은 아니라는 것을 증명한다.
concepts: [smooth-map-on-a-subset, smooth-bump-functions, smooth-approximation-on-compact-sets, smooth-manifold-in-rn, local-parametrization-of-a-manifold, tangent-space-of-a-manifold, derivative-of-a-map-between-manifolds, smooth-manifold-examples]
---

구면 위의 함수를 미분하려면 먼저 무엇을 미분할지 정해야 합니다. 구면은 $\mathbb{R}^3$의 열린집합이 아니므로 전미분의 정의를 바로 쓸 수 없습니다. [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]은 점마다 둘레의 열린집합까지 매끄럽게 늘릴 수 있다는 것으로 이 문제를 풉니다. [[smooth-bump-functions|범프 함수와 단위분할]]은 점마다 따로 만든 것을 하나로 섞는 도구입니다. 그 첫 쓰임이 [[smooth-approximation-on-compact-sets|연속 사상의 매끄러운 근사]]입니다.

[[smooth-manifold-in-rn|매끄러운 다양체]]는 점마다 둘레의 공간을 매끄럽게 구부려 좌표 부분공간으로 펼 수 있는 집합입니다. 정의는 분명하지만 확인하기에는 불편합니다. [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]은 이 조건이 곡면을 매개변수로 그리는 것과 같고, 음함수 정리에서처럼 방정식으로 잘라 내거나 그래프로 쓰는 것과도 같다고 말합니다. 실제로 다양체인지 볼 때는 이 셋 가운데 편한 것을 씁니다.

그다음은 미분입니다. [[tangent-space-of-a-manifold|접공간]]은 다양체 안에 머무는 곡선의 속도를 모두 모은 것이고, 차원이 다양체의 차원과 같은 부분공간입니다. 다양체 사이의 사상은 곡선을 곡선으로 옮기므로 속도도 옮깁니다. 이것이 [[derivative-of-a-map-between-manifolds|사상의 미분]]입니다. 연쇄법칙과 역함수 정리가 열린집합에서와 같은 꼴로 성립합니다.

마지막으로 [[smooth-manifold-examples|다양체인 것과 아닌 것]]에서 정의를 시험합니다. 구면, 그래프, 원환면은 다양체이고, 만나는 두 직선과 뾰족한 곡선과 원뿔은 아닙니다. 아니라는 증명에서는 원점을 지나는 곡선의 속도를 셉니다. 접공간의 차원이 차원을 정한다는 사실이 여기서 쓰입니다.
