---
title: 구조 정리
summary: 유클리드 정역 위의 가군의 꼬임 원소와 꼬임 부분가군을 정의하고, 스미스 표준형으로 유한생성 가군이 D/d₁D, …, D/d_sD 와 D 몇 개의 직합과 동형이라는 구조 정리(불변 인자 꼴)를 얻는다. 그 따름으로 꼬임 없는 유한생성 가군은 자유이고, 몫 M/M_tor 의 계수로 자유 계수를 정한다. 기약원 p 와 자연수 k 마다 p^{k−1}M/p^kM 의 D/pD 위의 차원으로 셈 불변량 β_{p,k} 를 정의해, 불변 인자가 연관원의 차이를 빼고 하나로 정해짐과 동형 판정을 증명한다. 서로소인 인자로 순환 가군을 나누어 기본 인자 꼴을 얻고, 정수와 다항식환 위의 가군에서 두 꼴을 계산한다.
concepts:
  - torsion-submodule
  - structure-theorem-invariant-factor-form
  - torsion-free-finitely-generated-module-is-free
  - counting-invariants-of-modules
  - uniqueness-of-invariant-factors-of-modules
  - elementary-divisors-of-modules
  - structure-theorem-examples
---

이 단원은 이 강의 1–3단원의 가군, 몫가군, 직합과 자유 가군, 4단원의 여핵과 제시, 5단원의 스미스 표준형과 [[cokernel-of-a-diagonal-matrix|대각행렬의 여핵]]을 씁니다. 그 밖에 환론 2 강의의 [[euclidean-domain|유클리드 정역]]과 기약원, 다항식환과 체 강의 4단원의 체 위의 벡터공간과 차원을 빌립니다.

[[torsion-submodule|꼬임 부분가군]]은 정역 $D$ 위의 가군 $M$에서 영이 아닌 스칼라를 곱해 $0$이 되는 원소를 꼬임 원소라 하고, 그것들을 모은 $M_{\mathrm{tor}}$가 부분가군이라는 것을 보입니다. 두 꼬임 원소의 합이 꼬임 원소라는 것은 두 스칼라의 곱이 영이 아니라는 데, 곧 $D$가 정역이라는 데 기댑니다. 꼬임 원소가 $0$뿐이면 꼬임 없는 가군, 모든 원소가 꼬임 원소이면 꼬임 가군이라 하고, 몫 $M/M_{\mathrm{tor}}$는 꼬임 없는 가군입니다. 체 위의 가군, 곧 벡터공간은 꼬임 없는 가군이고, $d \ne 0$이면 $D/dD$는 꼬임 가군입니다.

[[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]이 이 단원의 중심입니다. $D$가 유클리드 정역이면 유한생성 $D$-가군 $M$은 제시 $A$를 갖고, $A$의 스미스 표준형에서 가역원인 대각성분을 버리면 $M \cong \mathcal{Z}(d_1, \dots, d_s; r)$, 곧 $D/d_1D, \dots, D/d_sD$와 $D$ $r$개의 직합과 동형이 됩니다. 여기서 $d_i$는 모두 $0$이 아니고 가역원이 아니며 $d_1 \mid d_2 \mid \cdots \mid d_s$인데, 이것을 구조 정리의 조건이라 부릅니다. 이 직합 안에서 앞의 $s$개 성분이 꼬임 부분가군이고 뒤의 $r$개 성분이 자유 부분을 이루므로, $M_{\mathrm{tor}} \cong \mathcal{Z}(d; 0)$이고 $M/M_{\mathrm{tor}} \cong D^r$입니다. 소멸 아이디얼은 $r \ge 1$이면 $\{0\}$이고 $r = 0$, $s \ge 1$이면 마지막 항 $d_s$가 생성합니다.

[[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]는 구조 정리에서 $s = 0$인 경우입니다. 유한생성 가군에서 자유인 것과 꼬임 없는 것은 같고, $M/M_{\mathrm{tor}}$는 자유이므로 그 계수를 $M$의 자유 계수라 합니다. $M$은 꼬임 부분가군과 $D^r$과 동형인 부분가군의 내부 직합입니다. 유한생성이라는 가정은 빠질 수 없습니다. 유리수 전체 $\mathbb{Q}$는 꼬임 없는 $\mathbb{Z}$-가군이지만 자유가 아닙니다.

구조 정리는 $d_i$와 $r$가 있다는 것만 말하고, 다른 제시에서 다른 열이 나오지 않는다는 것은 말하지 않습니다. [[counting-invariants-of-modules|가군의 셈 불변량]]은 그것을 가리는 값을 만듭니다. 기약원 $p$와 자연수 $k$에 대하여 $p^{k-1}M/p^kM$은 $p$를 곱하면 $0$이 되므로 체 $D/pD$ 위의 벡터공간이고, 그 차원을 $\beta_{p,k}(M)$이라 합니다. 동형인 가군은 같은 $\beta_{p,k}$를 갖고, $\mathcal{Z}(d; r)$에서 $\beta_{p,k}$는 $r$에 $p^k$가 나누는 $d_i$의 개수를 더한 것입니다.

[[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]은 이 개수들로 열을 되찾습니다. 두 열이 구조 정리의 조건을 만족하고 모든 $p$, $k$에서 나누어지는 항의 개수가 같으면 길이가 같고 같은 자리의 항이 연관원이라는 것을 유클리드 함수에 대한 강한 귀납으로 보이므로, $r$와 $s$와 $d_i$는 연관원의 차이를 빼고 $M$이 정합니다. 그래서 $d_1, \dots, d_s$를 $M$의 불변 인자의 열이라 부를 수 있고, 정수 위에서는 $2$ 이상인 정수로, 체 위의 다항식환에서는 모닉 다항식으로 하나를 고정할 수 있습니다. 두 유한생성 가군이 동형인 것은 자유 계수와 불변 인자가 같을 때이고, 또 자유 계수와 모든 셈 불변량이 같을 때입니다.

[[elementary-divisors-of-modules|기본 인자 꼴]]은 불변 인자를 더 잘게 나눕니다. $aD + bD = D$이면 $D/abD \cong D/aD \oplus D/bD$이므로, 각 $d_i$를 서로 연관원이 아닌 기약원의 거듭제곱의 곱으로 쓴 소인수 꼴을 따라 $D/d_iD$를 쪼개면 $M$은 $D/q^eD$ 꼴의 가군과 $D$ $r$개의 직합과 동형이 됩니다. 이 $q^e$들을 기본 인자라 합니다. 기약원 $p$의 연관원인 $q_i$ 가운데 $e_i \ge k$인 것의 개수는 $\beta_{p,k} - r$이므로, 기본 인자도 연관원과 순서의 차이를 빼고 $M$이 정합니다.

[[structure-theorem-examples|구조 정리의 예]]는 이 도구들을 구체적인 가군에 씁니다. $\mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}$의 불변 인자 $2, 12$와 기본 인자 $4, 2, 3$, 정수 행렬이 제시하는 가군, 소멸 아이디얼이 같아도 셈 불변량으로 갈리는 두 $\mathbb{Q}[X]$-가군, 같은 네 다항식으로 만든 가군이 $\mathbb{R}[X]$와 $\mathbb{Z}_2[X]$에서 서로 다른 불변 인자를 갖는 것을 계산합니다.
