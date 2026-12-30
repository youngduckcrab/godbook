---
title: 볼록체와 연속 최소
summary: 유계 볼록집합의 부피와 n차원 공의 부피를 구한 뒤, 대칭 볼록체를 키울 때 일차독립인 격자점이 차례로 드는 배율인 연속 최소를 정한다. 민코프스키의 첫째 정리와 둘째 정리를 증명하고, 쌍대 격자의 연속 최소와 견준다.
concepts: [bounded-convex-set-is-jordan-measurable, volume-of-the-n-ball, successive-minima, minkowski-bound-for-shortest-vector, minkowski-second-theorem, successive-minima-and-dual-lattice, successive-minima-examples]
---

[[minkowski-convex-body-theorem|민코프스키 볼록체 정리]]는 원점에 대해 대칭인 볼록집합의 부피가 충분히 크면 그 안에 $0$이 아닌 격자점이 있다고 말합니다. 이 단원은 물음을 조금 바꿉니다. 볼록집합을 원점에서 천천히 키우면 첫 격자점은 언제 들어올까요? 그 점과 다른 방향의 격자점은 또 언제 들어올까요?

먼저 부피를 잴 준비를 합니다. [[bounded-convex-set-is-jordan-measurable|유계 볼록집합의 부피]]는 유계인 볼록집합이 언제나 조르당 부피를 가진다는 것과, 그 부피를 단면의 부피를 적분해서 얻을 수 있다는 것을 증명합니다. 이것이 있으면 뒤에서 도형을 바꾸거나 자를 때마다 부피가 있는지를 다시 묻지 않아도 됩니다. [[volume-of-the-n-ball|n차원 공의 부피]]에서는 좌표를 두 개씩 떼어 내어 단위공의 부피 $\kappa_n$을 구합니다.

다음은 단원의 중심이 되는 정의입니다. [[successive-minima|연속 최소]]는 대칭 볼록체를 몇 배로 키워야 일차독립인 격자점 $i$개가 들어오는지를 잰 수입니다. 같은 항목에서 대칭 볼록체로 길이를 재는 방법도 정합니다. 볼록체 정리를 이 말로 옮기면 [[minkowski-bound-for-shortest-vector|가장 짧은 벡터의 한계]]가 됩니다. 첫째 연속 최소 하나만 쓰는 이 부등식은 격자가 한쪽으로 길쭉하면 힘을 잃습니다. [[minkowski-second-theorem|민코프스키의 둘째 정리]]는 연속 최소 $n$개를 모두 곱해 이 약점을 없앱니다. 이 단원에서 증명이 가장 길지만, 도형을 한 방향씩 키우며 부피를 견준다는 생각 하나로 이어집니다.

마지막 두 항목은 배운 것을 써 보는 자리입니다. [[successive-minima-and-dual-lattice|쌍대 격자의 연속 최소]]는 격자가 촘촘하면 쌍대 격자는 듬성듬성해야 한다는 말을 부등식으로 적습니다. [[successive-minima-examples|연속 최소의 예]]에는 둘째 정리의 두 한계가 실제로 이루어지는 볼록체와, 연속 최소를 길이로 갖는 벡터들이 $\mathbb{Z}$-기저가 되지 못하는 $5$차원 격자가 있습니다. 짧은 벡터를 모은다고 해서 격자 전체를 얻는 것은 아니라는 점을 기억해 두면 좋습니다.
