---
title: 군은 동형이고 콕세터 계는 다른 예
title_en: Coxeter Systems with Isomorphic Groups
aliases: [동형인 콕세터 군, 콕세터 계와 추상군, 콕세터 그래프는 군으로 정해지지 않는다, isomorphic Coxeter groups, isomorphism problem for Coxeter groups]
kind: proposition
field: group-theory
msc: ["20F55", "20B30"]
level: undergrad
summary: "콕세터 그래프가 다른데 군은 동형인 유한 콕세터 군을 두 계열 든다. 한 변의 표가 홀수의 두 배인 이면체군과, 홀수 차원의 부호 치환군이다. 그래서 군만으로는 생성원의 개수도, 그래프도, 기약인지도 알 수 없지만 생성원까지 주면 모두 정해진다."
requires: [coxeter-system, coxeter-graph, positive-definite-coxeter-graph, components-of-a-coxeter-group, standard-parabolic-subgroup, geometric-form-of-a-coxeter-matrix, coxeter-presentation-of-a-finite-reflection-group, dihedral-reflection-root-systems, dihedral-group, classical-root-systems, external-direct-product, internal-direct-product, group-isomorphism, integers-modulo-n, symmetric-group, reflections-and-strong-exchange, longest-element-of-a-coxeter-group]
proof: full
sources:
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.1절, Figure 2.1 앞뒤의 문단, p.13–14"
    checked: original
    note: "출처는 원소가 12 개인 이면체군이 I₂(6)형과 A₁ × A₂형의 두 가지로 콕세터 군이 된다는 예를 들고, 그래서 군과 생성원을 함께 말해야 한다고 적는다. (1)의 k = 3 인 경우이고 (3)의 뜻이다. 일반의 k 와 n 에 대한 증명은 여기서 적었다."
  - ref: singla-finite-coxeter-groups
    loc: "1.5절 Groups of type D_n, Definition 1.28, p.8"
    checked: original
    note: "D_n 형의 군을 B_n 형의 군의 지표가 2 인 부분군으로 정한다. (2)는 이 부분군과 −1 이 n 이 홀수일 때 전체를 직곱으로 나눈다는 말이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 푸앵카레 다항식의 등식과 앞 주 소행렬식, 위수의 곱을 다시 계산했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계는 [[coxeter-system|콕세터 계]], 콕세터 그래프와 기약은 [[coxeter-graph|콕세터 그래프]], 형은 [[positive-definite-coxeter-graph|양의 정부호 콕세터 그래프]], $\mathbb{Z}_2$는 [[integers-modulo-n|법 n의 정수]]의 덧셈군, $\times$는 [[external-direct-product|두 군의 직곱]], $\cong$는 [[group-isomorphism|군의 동형]]의 것이다. 그래프의 연결 성분의 형이 $\mathrm{X}$와 $\mathrm{Y}$ 둘이면 **$\mathrm{X} \times \mathrm{Y}$형**이라 한다.

다음이 성립한다.

1. (**이면체군**) $k \ge 3$이 홀수라 하자. $M$은 크기가 $2$이고 $m(1, 2) = 2k$인 콕세터 행렬, $M'$은 크기가 $3$이고 $m'(1, 2) = k$, $m'(1, 3) = m'(2, 3) = 2$인 콕세터 행렬이라 하고, $(W; s_1, s_2)$와 $(W'; s'_1, s'_2, s'_3)$을 각각 그 콕세터 계라 하자. 그러면 $W \cong W'$이고 두 군의 원소는 $4k$개이다.
2. (**부호 치환**) $n \ge 3$이 홀수라 하자. $W$가 $\mathrm{B}_n$형 콕세터 계의 군이고 $W'$이, $n = 3$이면 $\mathrm{A}_1 \times \mathrm{A}_3$형, $n \ge 5$이면 $\mathrm{A}_1 \times \mathrm{D}_n$형 콕세터 계의 군이면 $W \cong W'$이다. 특히 $n = 3$이면 두 군은 $\mathbb{Z}_2 \times S_4$와 동형이고 원소가 $48$개이다.
3. (**군만으로는 정해지지 않는다**) (1)과 (2)에서 두 콕세터 계는 생성원의 개수가 다르고, $W$의 콕세터 계는 기약이지만 $W'$의 콕세터 계는 기약이 아니다. 거꾸로 군과 생성원의 열을 함께 주면 콕세터 행렬이 정해진다. 곧 $(W; s_1, \dots, s_n)$이 $M$의 콕세터 계이고 $M'$의 콕세터 계이기도 하면 $M = M'$이다.
:::

:::english
Coxeter systems, Coxeter graphs, irreducibility, types, the additive group $\mathbb{Z}_2$, direct products and $\cong$ are as in their entries. A graph with exactly two connected components, of types $\mathrm{X}$ and $\mathrm{Y}$, is said to be of **type $\mathrm{X} \times \mathrm{Y}$**.

The following hold.

(1) (**Dihedral groups**) Let $k \ge 3$ be odd. Let $M$ be the Coxeter matrix of size $2$ with $m(1, 2) = 2k$, let $M'$ be the Coxeter matrix of size $3$ with $m'(1, 2) = k$ and $m'(1, 3) = m'(2, 3) = 2$, and let $(W; s_1, s_2)$ and $(W'; s'_1, s'_2, s'_3)$ be Coxeter systems of $M$ and $M'$. Then $W \cong W'$, and both groups have $4k$ elements.

(2) (**Signed permutations**) Let $n \ge 3$ be odd. Let $W$ be the group of a Coxeter system of type $\mathrm{B}_n$, and let $W'$ be the group of a Coxeter system of type $\mathrm{A}_1 \times \mathrm{A}_3$ if $n = 3$ and of type $\mathrm{A}_1 \times \mathrm{D}_n$ if $n \ge 5$. Then $W \cong W'$. In particular, for $n = 3$ both groups are isomorphic to $\mathbb{Z}_2 \times S_4$ and have $48$ elements.

(3) (**The group alone is not enough**) In (1) and (2) the two Coxeter systems have different numbers of generators, and the Coxeter system of $W$ is irreducible while that of $W'$ is not. On the other hand, the group together with the list of generators determines the Coxeter matrix: if $(W; s_1, \dots, s_n)$ is a Coxeter system of $M$ and also of $M'$, then $M = M'$.
:::

## 직관

정육각형의 대칭 $12$개를 생각합시다. 정육각형 안에는 정삼각형이 둘 들어 있고, 반 바퀴 돌리기는 둘을 맞바꿉니다. 정육각형의 대칭은 "정삼각형 하나를 자기 자신으로 보내는 대칭을 고르고, 거기에 반 바퀴를 더할지 말지 정하는 것"과 같습니다. 반 바퀴 돌리기는 모든 대칭과 순서를 바꿀 수 있으므로 두 선택은 서로 간섭하지 않습니다. 그래서 거울 두 장으로 만든 군이, 거울 두 장과 그 둘에 수직인 거울 한 장으로 만든 군과 똑같아집니다.

부호 치환에서도 같은 일이 일어납니다. 홀수 차원에서 모든 좌표의 부호를 바꾸는 $-1$은 부호를 홀수 번 바꾸므로, 부호를 짝수 번 바꾸는 것들의 모임에 속하지 않습니다. 이 $-1$을 떼어 내면 전체가 직곱으로 갈라집니다. 짝수 차원에서는 $-1$이 이미 그 모임 안에 있어서 떼어 낼 수 없습니다.

두 경우 모두 "반사"가 무엇인지가 달라집니다. 왼쪽 계에서 $-1$은 반사가 아니지만 오른쪽 계에서는 생성원, 곧 반사입니다. 추상적인 군은 어느 원소가 거울인지 알려 주지 않습니다.

## 증명

:::idea
두 경우 모두 $W$를 중심에 있는 위수 $2$의 원소가 생성하는 부분군과 다른 부분군의 내부 직곱으로 쓰고, 그 다른 부분군이 $k$에 대한 이면체군이거나 부호의 개수가 짝수인 부호 치환의 군임을 확인합니다. 오른쪽 계가 직곱이라는 것은 기약 성분으로 나누는 정리입니다.
:::

:::hint
$D_{2k}$에서 회전 $r^k$은 모든 원소와 교환합니다. $k$가 홀수이면 $r^k$은 $r^2$의 거듭제곱이 아닙니다.
:::

:::proof
$C_2$로 원소가 둘인 군을 쓴다. $1$이 아닌 원소의 위수가 $2$이므로 $C_2 \cong \mathbb{Z}_2$이고, 크기가 $1$인 콕세터 행렬의 콕세터 계의 군은 이것이다(생성원 $s$가 $s^2 = 1$, $s \ne 1$을 만족하고 군을 생성한다. 콕세터 계의 (3)).

**(1)** $m \ge 3$이면 크기가 $2$이고 $m(1, 2) = m$인 콕세터 행렬의 콕세터 계의 군은 $D_m$과 동형이다. [[dihedral-reflection-root-systems|계수가 2 인 반사 근계]]의 (2)와 [[coxeter-presentation-of-a-finite-reflection-group|유한 반사군의 콕세터 표시]]의 (1)에 의해 $W(\Phi(\mathrm{I}_2(m)))$은 이 행렬의 콕세터 계의 군이고, 앞 항목의 (1)에 의해 $D_m$과 동형이기 때문이다(콕세터 계의 (4)). 따라서 $W \cong D_{2k}$이다. $M'$의 그래프의 연결 성분은 $\{1, 2\}$와 $\{3\}$이므로 [[components-of-a-coxeter-group|콕세터 군의 기약 성분]]의 (1)과 [[internal-direct-product|내부 직곱]]의 (2)에 의해 $W'$은 $\{1, 2\}$와 $\{3\}$의 표준 매개 부분군의 직곱과 동형이고, [[standard-parabolic-subgroup|표준 매개 부분군]]의 (1)에 의해 두 부분군은 각각 $m(1, 2) = k$인 크기가 $2$인 행렬과 크기가 $1$인 행렬의 콕세터 계의 군이다. 곧 $W' \cong D_k \times C_2$이다.

$D_{2k} \cong D_k \times C_2$를 보이면 된다. $D_{2k}$에서 $z = r^k$, $H = \{r^{2a} : a \in \mathbb{Z}\} \cup \{r^{2a}s : a \in \mathbb{Z}\}$라 하자. [[dihedral-group|이면체군]]의 (3)의 곱의 식에서 $H$는 부분군이고, $r^i = r^j$인 것은 정확히 $i \equiv j \pmod{2k}$일 때이므로 원소가 $2k$개이다. $z^2 = r^{2k} = e$이고 $z \ne e$이며, $zs = r^ks = sr^{-k} = sr^k = sz$이므로 $z$는 모든 원소와 교환한다. $k$가 홀수이므로 $z$는 $r^{2a}$ 꼴이 아니고($2a \equiv k \pmod{2k}$이면 $k$가 짝수이다), 회전이므로 $r^{2a}s$ 꼴도 아니다. 그러므로 $H \cap \{e, z\} = \{e\}$이다. $H$의 지표는 $2$이고 $z \notin H$이므로 $D_{2k} = H \cup Hz$이다. 곧 $D_{2k}$는 $H$와 $\{e, z\}$의 내부 직곱이고 $D_{2k} \cong H \times C_2$이다. $D_k$의 회전과 반사를 $\rho$, $\sigma$로 쓰면, $\rho^a$를 $r^{2a}$로, $\rho^a\sigma$를 $r^{2a}s$로 보내는 함수 $D_k \to H$는 잘 정의된 전단사이고($a \equiv b \pmod k$인 것은 정확히 $2a \equiv 2b \pmod{2k}$일 때이다) 이면체군의 (3)의 네 식을 지키므로 동형사상이다. 원소의 개수는 $|D_{2k}| = 4k$이다.

**(2)** $\mathrm{B}_n$형 콕세터 계의 군은 근계 $\Phi(\mathrm{B}_n)$의 바일 군과 동형이다. [[classical-root-systems|고전형 근계]]의 (1)과 (3)의 밑은 단순계이고(단순계와 양근의 (4)), 유한 반사군의 콕세터 표시의 (1)과 콕세터 그래프의 (4)에 의해 바일 군은 $\mathrm{B}_n$형 콕세터 계의 군이며, 형이 같은 두 콕세터 계의 군은 동형이다(콕세터 그래프의 (2)). 같은 까닭으로 $n \ge 5$이면 $\mathrm{D}_n$형, $n = 3$이면 $\mathrm{A}_3$형 콕세터 계의 군은 $\Phi(\mathrm{D}_n)$의 바일 군과 동형이다. $\Phi(\mathrm{D}_3)$은 $\mathrm{A}_3$형이기 때문이다(고전형 근계의 (3)의 (ii)).

고전형 근계의 (4)의 (ii)와 (iii)에 의해 $\Phi(\mathrm{B}_n)$의 바일 군 $G$는 $\mathbb{R}^n$의 부호 치환 전체이고, $\Phi(\mathrm{D}_n)$의 바일 군 $H$는 부호의 개수가 짝수인 것 전체이며, $|G| = 2^n\,n!$, $|H| = 2^{n-1}\,n!$이다. $z$를 $v$를 $-v$로 보내는 사상이라 하면, $z$는 $\sigma = 1$이고 모든 $\eta_i = -1$인 부호 치환이므로 $z \in G$이고, 부호의 개수가 홀수 $n$이므로 $z \notin H$이다. $z$는 모든 선형사상과 교환하고 $z^2 = 1$이다. $H$의 지표는 $2$이고 $z \notin H$이므로 $G = H \cup Hz$이고 $H \cap \{1, z\} = \{1\}$이다. 따라서 $G$는 $H$와 $\{1, z\}$의 내부 직곱이고 $G \cong H \times C_2$이다. 한편 (1)에서처럼 콕세터 군의 기약 성분의 (1)과 표준 매개 부분군의 (1)에 의해 $W' \cong C_2 \times H$이다. 그러므로 $W \cong W'$이다(두 군의 직곱의 (6)). $n = 3$이면 $H$는 $\Phi(\mathrm{A}_3)$의 바일 군과 동형이고, 이것은 [[symmetric-group|대칭군]] $S_4$와 동형이다(고전형 근계의 (4)의 (i)). 원소는 $2 \cdot 24 = 48$개이다.

**(3)** (1)에서 생성원은 $2$개와 $3$개이고 (2)에서는 $n$개와 $n + 1$개이다. (1)의 $\Gamma_M$에는 변 $\{1, 2\}$가 있어서 연결되어 있고, (2)의 $\mathrm{B}_n$은 목록의 그래프이므로 연결되어 있다(양의 정부호 콕세터 그래프의 (5)). $W'$의 그래프는 두 경우 모두 연결 성분이 둘이다. 마지막 주장은 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 (6)이다.
:::

## 예시와 반례

:::example[원소가 12개인 군]
$k = 3$이면 $D_6 \cong D_3 \times \mathbb{Z}_2$입니다. 앞의 것은 정육각형의 대칭군이고 뒤의 것은 밑면이 정삼각형인 곧은 각기둥의 대칭군입니다. $D_6$에서 $r^2$과 $s$는 정육각형의 꼭짓점을 하나씩 건너뛴 정삼각형의 대칭을 만들고, $r^3$이 각기둥의 위아래를 바꾸는 거울의 자리를 맡습니다.
:::

:::example[반사의 개수가 다르다]
가장 긴 원소의 길이는 [[reflections-and-strong-exchange|콕세터 계의 반사]]의 개수와 같습니다([[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]]의 (2)). (2)의 $n = 3$에서 $\mathrm{B}_3$형의 반사는 $9$개이고 $\mathrm{A}_1 \times \mathrm{A}_3$형의 반사는 $1 + 6 = 7$개입니다. 군이 같아도 길이의 분포가 다르므로, 원소의 길이를 세어 만든 양은 군이 아니라 콕세터 계의 것입니다. (1)에서도 반사는 $2k$개와 $k + 1$개로 다릅니다.
:::

:::counterexample[k 가 짝수이면]
(1)에서 $k$가 홀수라는 조건을 뺄 수 없습니다. $k = 4$이면 $D_8$에는 위수가 $8$인 원소가 있지만, $D_4 \times \mathbb{Z}_2$의 원소의 위수는 $1$, $2$, $4$뿐입니다. 위에서 쓴 $z = r^4$은 $r^2$의 거듭제곱이어서 $H$ 밖으로 나오지 못합니다.
:::

:::counterexample[n 이 짝수이면]
$n = 4$에서도 (2)의 동형은 성립하지 않습니다. $\Phi(\mathrm{D}_4)$의 바일 군 $H$에는 $-1$이 들어 있어서 $H \times \mathbb{Z}_2$에서 모든 원소와 교환하는 원소는 적어도 $(1, 0)$, $(-1, 0)$, $(1, 1)$, $(-1, 1)$의 넷입니다. $\mathrm{B}_4$형의 군에서 모든 원소와 교환하는 것은 $1$과 $-1$뿐입니다. 좌표의 부호 하나만 바꾸는 사상들과 교환하려면 좌표축을 저마다 자기 자신으로 보내야 하고, 자리를 바꾸는 사상들과 교환하려면 부호가 모두 같아야 하기 때문입니다.
:::

## 확인 질문

:::check[$W(\Phi(\mathrm{I}_2(10)))$과 군이 동형인, 생성원이 셋인 콕세터 계를 들면?]
$k = 5$이므로 $m(1, 2) = 5$, $m(1, 3) = m(2, 3) = 2$인 콕세터 계입니다. 두 군의 원소는 $20$개입니다.
:::

:::check[콕세터 계 $(W; s_1, \dots, s_n)$에서 $n$은 군 $W$만으로 정해지는가?]
아닙니다. (1)에서 원소가 $12$개인 같은 군이 생성원 둘짜리와 셋짜리 콕세터 계를 모두 갖습니다. $n$은 어느 원소들을 생성원으로 골랐는지까지 말해야 정해집니다.
:::
