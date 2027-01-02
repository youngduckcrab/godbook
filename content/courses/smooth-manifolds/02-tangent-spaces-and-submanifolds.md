---
title: 접공간과 부분다양체
summary: "접벡터를 함수를 미분하는 규칙으로 정의하고 접다발을 만든다. 계수 정리로 부분다양체를 다루고, 앞서 배운 유클리드 공간 안의 다양체와 같은 것임을 확인한 뒤 모든 다양체가 유클리드 공간에 매장된다는 것을 증명한다."
concepts: [tangent-space-as-derivations, differential-and-curves, tangent-bundle-of-an-abstract-manifold, constant-rank-theorem, submanifold-of-an-abstract-manifold, embedded-and-abstract-manifolds-agree, whitney-embedding-theorem]
---

둘레의 공간이 없는 다양체에서 접벡터를 무엇이라 해야 할까요. [[tangent-space-as-derivations|도함수로 정의한 접공간]]은 벡터를 그것이 함수에 하는 일로 바꾸어 정의하고, 이 공간의 차원이 다양체의 차원과 같다는 것을 증명합니다. [[differential-and-curves|사상의 미분과 곡선의 속도]]는 매끄러운 사상이 접벡터를 옮기는 방법과, 모든 접벡터가 곡선의 속도라는 것을 말합니다. 점마다 있는 접공간을 모은 [[tangent-bundle-of-an-abstract-manifold|접다발]]은 다시 다양체이고, 벡터장은 이 다양체로 가는 매끄러운 사상이 됩니다.

미분의 계수가 일정하면 사상은 국소적으로 선형사상처럼 생겼습니다. 이것이 [[constant-rank-theorem|계수 정리]]이고, 잠김과 잠수의 국소 꼴이 여기서 나옵니다. [[submanifold-of-an-abstract-manifold|부분다양체와 잠긴 부분다양체]]에서는 다양체 안의 다양체를 두 가지로 나눕니다. 둘레의 다양체에서 위상까지 물려받은 것과, 원환면을 끝없이 감는 직선처럼 자기 위상을 따로 갖는 것입니다.

[[embedded-and-abstract-manifolds-agree|ℝᴺ 안의 다양체와의 일치]]는 유클리드 공간 안의 부분집합으로 정의한 다양체, 접공간, 벡터장의 괄호가 여기서 정의한 것과 맞는다는 것을 하나씩 확인합니다. 그리고 [[whitney-embedding-theorem|휘트니의 매장 정리]]는 모든 다양체가 유클리드 공간의 닫힌 부분다양체와 미분동형이라고 말합니다. 그래서 유클리드 공간 안의 다양체에 대해 증명한 정리 가운데 미분동형으로 옮겨도 그대로인 것을 여기서도 쓸 수 있습니다.

읽는 동안 어떤 결과가 한 점에서의 조건만 쓰고 어떤 결과가 그 둘레나 다양체 전체에 대한 조건을 쓰는지 살펴보면 좋습니다. 역함수 정리는 한 점의 미분만 보지만, 단사 잠김이 매장인지는 다양체 전체를 보아야 압니다.
