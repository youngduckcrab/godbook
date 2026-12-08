---
title: 유한생성 아벨군
summary: 아벨군을 ℤ-가군으로 보고 6단원의 구조 정리를 ℤ 에 써서, 유한생성 아벨군이 ℤ_{d₁}, …, ℤ_{d_s} 와 ℤ 몇 개의 직곱과 동형이라는 기본정리와 그 유일성을 얻는다. 군론 2 의 유한 아벨군의 기본정리와 불변 인자·기본 인자·셈 불변량이 같은 것임을 보이고, 부분군의 생성원과 자유 계수, 소거, 정수 행렬의 여핵의 원소의 개수가 |det A| 라는 것을 증명한다.
concepts:
  - finitely-generated-abelian-group
  - fundamental-theorem-of-finitely-generated-abelian-groups
  - finitely-generated-and-finite-abelian-groups
  - subgroups-of-finitely-generated-abelian-groups
  - presentations-of-abelian-groups
  - finitely-generated-abelian-group-examples
---

이 단원은 이 강의 1단원의 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 대응, 4단원의 여핵과 제시, 5단원의 스미스 표준형, 6단원의 구조 정리와 그 유일성, 기본 인자와 셈 불변량을 씁니다. 그 밖에 추상대수 강의의 부분군과 몫군, 군론 2 강의의 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]], 여러 군의 직곱, [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]를 빌립니다.

1단원에서 아벨군은 정수배를 스칼라배로 하는 $\mathbb{Z}$-가군이 된다는 것을 보았고, 부분군과 부분가군, 준동형과 $\mathbb{Z}$-준동형, 몫군과 몫가군이 같은 것이라는 것도 앞 단원들의 항목에 진술로 있습니다. 그래서 이 단원은 "아벨군을 $\mathbb{Z}$-가군으로 본다"는 일반 대응을 다시 세우지 않고, 유한생성과 꼬임에 관한 것만 더합니다.

[[finitely-generated-abelian-group|유한생성 아벨군]]은 유한 부분집합 $S$로 $\langle S \rangle = G$가 되는 아벨군입니다. 이것은 $\mathbb{Z}$-가군으로 유한생성인 것과 같고, 위수가 유한한 원소는 꼬임 원소와 같습니다. 유한군, $\mathbb{Z}^n$, $\mathbb{Z}_n$은 유한생성이고, 유한생성은 준동형의 상과 몫군으로 옮겨 갑니다. 두 군의 직곱 $G \times H$는 직합 $G \oplus H$와 같은 군으로 읽을 수 있습니다. 덧셈군 $\mathbb{Q}$는 유한생성이 아닙니다.

[[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]가 이 단원의 중심입니다. 6단원의 구조 정리를 $D = \mathbb{Z}$에 쓰면, 유한생성 아벨군 $G$는 $\mathbb{Z}_{d_1}, \dots, \mathbb{Z}_{d_s}$와 $\mathbb{Z}$ $r$개의 직곱과 동형이고, $d_i \ge 2$이며 $d_1 \mid d_2 \mid \cdots \mid d_s$로 잡으면 $s$, $r$, $d_i$가 하나로 정해집니다. $\mathbb{Z}$의 가역원이 $\pm 1$뿐이어서, 6단원에서 "연관원의 차이를 빼고" 정해지던 불변 인자를 양수로 고정할 수 있기 때문입니다. 기본 인자 꼴도 같은 식으로 얻고, $G$가 유한군인 것은 정확히 $r = 0$, 곧 모든 원소의 위수가 유한할 때입니다. 꼬임 부분 $G_{\mathrm{tor}}$는 원소가 $d_1 \cdots d_s$개인 부분군이고 $G \cong G_{\mathrm{tor}} \times \mathbb{Z}^r$입니다. 유한생성이라는 가정은 빠질 수 없습니다. 자연수에서 $\mathbb{Z}_2$로 가는 함수 가운데 유한 개의 자리에서만 $0$이 아닌 것 전체는 모든 원소의 위수가 유한한 무한 아벨군입니다.

[[finitely-generated-and-finite-abelian-groups|유한 아벨군의 기본정리와의 관계]]는 군론 2 강의와 이 강의가 같은 것을 말한다는 것을 확인합니다. 유한 아벨군에 대하여 군론 2 의 불변 인자의 열과 이 강의의 불변 인자의 열이 같고, 기본 인자도 같습니다. 셈 불변량은 두 강의에서 다르게 정의되었습니다. 군론 2 의 $\nu_{p,k}(G)$는 $p^{k-1}$배 한 원소 전체의 부분군 안에서 $p$배 하면 $0$이 되는 원소를 세어 정하고, 이 강의의 $\beta_{p,k}(G)$는 $p^{k-1}G/p^kG$의 체 $\mathbb{Z}/p\mathbb{Z}$ 위의 차원입니다. 하나의 직곱 $\prod \mathbb{Z}_{d_i}$에 두 셈의 공식을 함께 써서 $\beta_{p,k}(G) = \nu_{p,k}(G)$를 얻습니다.

[[subgroups-of-finitely-generated-abelian-groups|유한생성 아벨군의 부분군]]은 4단원의 유클리드 정역 위의 결과를 군으로 옮깁니다. 원소 $m$개로 생성되는 아벨군의 부분군은 $m$개 이하로 생성되고, $\mathbb{Z}^n$의 부분군은 $k \le n$인 $\mathbb{Z}^k$와 동형이며, 부분군의 자유 계수는 전체의 자유 계수 이하입니다. 기본정리의 유일성에서 소거 $G \times H \cong G \times K \Rightarrow H \cong K$가 나오는데, 이것도 유한생성이 아니면 깨집니다.

[[presentations-of-abelian-groups|정수 행렬이 제시하는 아벨군]]은 4단원의 제시를 군의 말로 다시 읽습니다. 정수 행렬 $A$의 열은 생성원 사이의 관계이고, 영이 아닌 대각성분이 양수인 스미스 표준형에서 $1$이 아닌 대각성분이 불변 인자, 영인 대각 자리의 수가 자유 계수가 됩니다. 그래서 행이 열보다 많은 행렬의 여핵은 무한군이고, 정사각 정수 행렬의 여핵은 $\det A \ne 0$일 때만 유한군이며 그때 원소가 $|\det A|$개입니다. 행렬식이 같아도 여핵은 동형이 아닐 수 있습니다.

[[finitely-generated-abelian-group-examples|유한생성 아벨군의 예]]는 이 도구들로 두 가지를 셉니다. 꼬임 부분의 원소가 $12$개이고 자유 계수가 $1$인 유한생성 아벨군은 불변 인자의 열이 $12$이거나 $2, 6$인 두 가지뿐이고, $\mathbb{Z}^2$를 $(a, b)$가 생성하는 부분군으로 나눈 몫은 $\gcd(a, b) = 1$이면 $\mathbb{Z}$, 그렇지 않으면 $\mathbb{Z}_{\gcd(a, b)} \times \mathbb{Z}$입니다.

다음 단원은 같은 구조 정리를 체 $F$ 위의 다항식환 $F[X]$에 써서 선형사상의 유리 표준형을 얻습니다.
