---
title: 극대 토랄 부분대수의 켤레
title_en: Conjugacy of Maximal Toral Subalgebras
aliases: [카르탕 부분대수의 켤레, 켤레 정리, 반단순 리 대수의 형, 반단순 리 대수의 딘킨 도형, conjugacy of Cartan subalgebras]
kind: theorem
field: lie-groups
msc: ["17B20", "17B22"]
level: undergrad
summary: 복소 반단순 리 대수의 두 극대 토랄 부분대수는 멱영원에서 나온 자기동형들의 합성으로 서로 옮겨진다. 따라서 근계와 딘킨 도형은 리 대수만으로 정해지고, 두 반단순 리 대수가 동형인 것은 근계가 동형인 것과 같다.
requires: [toral-subalgebra, automorphisms-from-nilpotent-elements, root-system-of-a-semisimple-lie-algebra, root-system, cartan-matrix-of-a-root-system, classification-of-connected-dynkin-diagrams, dimension-over-a-field, lie-algebra, radical-of-a-lie-algebra, regular-elements-of-a-semisimple-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, equivalence-relation, continuity-of-maps-into-rn, connected-subsets-of-reals, connected-space, isomorphism-theorem-for-semisimple-lie-algebras, root-space-decomposition, cartan-matrix-determines-the-root-system]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "20절 Structure of semisimple Lie algebras, II, 20.2 Conjugacy of Cartan subalgebras, Theorem 20.10, p.103, 20.1 Strongly regular (regular semisimple) elements, Lemma 20.4, Lemma 20.5, p.100, Lemma 20.7, p.101; 44절 Maximal tori in compact groups, Cartan decomposition, 44.6 Cartan subalgebras in real semisimple Lie algebras, Exercise 44.19 의 (i), p.232"
    checked: original
    note: "정칙 원소 위의 동치관계와 동치류가 열린집합이라는 것, 정칙 원소 전체의 연결로 끝맺는 짜임이 (1)의 증명과 같다. 출처는 연결된 리 군의 딸림 작용으로 옮기고, 이 항목은 멱영원에서 나온 자기동형이 생성하는 군으로 옮긴다. 출처의 Lemma 20.4 는 복소직선에서 유한 개의 점을 피하는 길이 있다고만 하고, 이 항목은 그 길을 포물선으로 적어 자연수 가운데 하나를 고르는 일로 바꾸었다. Exercise 44.19 의 (i)은 sl_n(R) 에서 서로 켤레가 아닌 카르탕 부분대수를 들며, n = 2 이면 반례 '$\\mathbb{R}$ 위에서는 같은 방법이 통하지 않는다' 의 두 부분대수이다. 출처는 행렬의 고윳값을 보게 하고, 이 항목은 ad 의 고윳값을 본다."
  - ref: hall-groups-and-representations
    loc: "6장 The Representations of SU(3), and Beyond, 7절 Complex Semisimple Lie Algebras, Theorem 6.25, p.115"
    checked: original
    note: "두 카르탕 부분대수를 옮기는 리 대수의 자기동형이 있다는 것을 증명 없이 적는다. (1)은 그 자기동형을 멱영원에서 나온 것들의 합성으로 고를 수 있다는 것까지 말한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[toral-subalgebra|극대 토랄 부분대수]]는 그 항목, $\mathcal{E}(L)$은 [[automorphisms-from-nilpotent-elements|멱영원에서 나온 자기동형]], 리 대수의 근계는 [[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]], 근계의 동형은 [[root-system|근계]], 딘킨 도형과 도형의 동형은 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]], 근계의 형은 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]]의 것이다.

$L$과 $L'$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]이고 [[radical-of-a-lie-algebra|반단순]]이라 하자. $\{0_L\}$도 허락한다. 다음이 성립한다.

1. (켤레) $\mathfrak{t}_1$과 $\mathfrak{t}_2$가 $L$의 극대 토랄 부분대수이면 $g(\mathfrak{t}_1) = \mathfrak{t}_2$인 $g \in \mathcal{E}(L)$이 있다.
2. (근계는 $L$만으로 정해진다) $\mathfrak{t}_1$과 $\mathfrak{t}_2$가 $L$의 극대 토랄 부분대수이면, $\mathfrak{t}_1$에 관한 $L$의 근계와 $\mathfrak{t}_2$에 관한 $L$의 근계는 동형이다.

(2)에 의해 극대 토랄 부분대수를 밝히지 않고 **$L$의 근계**라 할 수 있다. 이때 동형인 근계를 구별하지 않는다. $L \ne \{0_L\}$이면 그 딘킨 도형과 형을 **$L$의 딘킨 도형**(Dynkin diagram of $L$), **$L$의 형**(type of $L$)이라 한다.

3. (동형의 판정) $L$과 $L'$이 리 대수로서 동형인 것은 정확히 $L$의 근계와 $L'$의 근계가 동형일 때이다. $L \ne \{0_L\}$이고 $L' \ne \{0_{L'}\}$이면, 이것은 정확히 $L$의 딘킨 도형과 $L'$의 딘킨 도형이 동형일 때이다.
:::

:::english
Maximal toral subalgebras, the group $\mathcal{E}(L)$, the root system of a Lie algebra, isomorphism of root systems, Dynkin diagrams and their isomorphisms, and types of root systems are as defined earlier.

Let $L$ and $L'$ be finite-dimensional semisimple Lie algebras over $\mathbb{C}$. The case $\{0_L\}$ is allowed. The following hold.

1. (Conjugacy) If $\mathfrak{t}_1$ and $\mathfrak{t}_2$ are maximal toral subalgebras of $L$, there is $g \in \mathcal{E}(L)$ with $g(\mathfrak{t}_1) = \mathfrak{t}_2$.
2. (The root system depends only on $L$) If $\mathfrak{t}_1$ and $\mathfrak{t}_2$ are maximal toral subalgebras of $L$, the root systems of $L$ with respect to $\mathfrak{t}_1$ and with respect to $\mathfrak{t}_2$ are isomorphic.

By (2) we may speak of the **root system of $L$** without naming a maximal toral subalgebra, not distinguishing isomorphic root systems. If $L \ne \{0_L\}$, its Dynkin diagram and its type are called the **Dynkin diagram of $L$** and the **type of $L$**.

3. (Criterion for isomorphism) $L$ and $L'$ are isomorphic as Lie algebras exactly when the root system of $L$ and the root system of $L'$ are isomorphic. If $L \ne \{0_L\}$ and $L' \ne \{0_{L'}\}$, this holds exactly when the Dynkin diagrams of $L$ and $L'$ are isomorphic.
:::

## 직관

지금까지 "근계"라는 말 앞에는 늘 "$\mathfrak{t}$에 관한"이 붙었습니다. 이 정리가 그 말을 떼어 줍니다. 극대 토랄 부분대수는 많지만 서로 옮길 수 있으므로, 어느 것으로 근계를 읽어도 같은 결과가 나옵니다.

$\mathfrak{sl}_n(\mathbb{C})$에서는 선형대수로 볼 수 있습니다. 극대 토랄 부분대수의 행렬들은 한 기저로 동시에 대각화되므로, 기저를 바꾸면 대각행렬 전체로 갑니다. 일반적인 반단순 리 대수에는 바꿀 기저가 없으니 다른 길이 필요합니다.

여기서 쓰는 길은 한 걸음씩 옮겨 가는 것입니다. 정칙 원소마다 그 중심화라는 극대 토랄 부분대수가 하나씩 붙어 있습니다. 정칙 원소 $x$를 조금 움직이면, 붙어 있는 부분대수도 $\mathcal{E}(L)$의 자기동형으로 옮겨진 것이 됩니다. 그래서 서로 옮길 수 있는 것끼리 묶으면 묶음마다 열린집합입니다. 만약 묶음이 둘 이상이라면, 한 묶음에서 다른 묶음으로 가는 길은 어딘가에서 갑자기 바뀌어야 합니다. 정칙 원소만 밟고 가는 길이 있으면 그런 일은 일어나지 않습니다.

실수 위라면 정칙이 아닌 점들이 길을 막을 수 있습니다. 직선에서 점 하나를 빼면 두 조각이 되기 때문입니다. 복소직선은 평면이고, 평면에서는 점 유한 개를 비켜 갈 수 있습니다. $\mathbb{C}$ 위에서 생각하는 덕을 보는 자리입니다.

## 증명

:::idea
정칙 원소 $x$, $y$의 중심화가 $\mathcal{E}(L)$로 옮겨질 때 $x \sim y$라 한다. 동치류는 열린집합이다. 두 정칙 원소 $p$, $q$를 지나는 복소직선에서 정칙이 아닌 점은 유한 개이므로, 그것을 피하는 포물선으로 $p$와 $q$를 잇는다. 구간 $[0, 1]$은 연결이므로 $p \sim q$이다.
:::

:::hint
실수 $s$마다 $t$를 $t + st(1 - t)\mathrm{i}$로 보내는 길은 $0$에서 $1$로 간다. 점 $b$를 지나는 $s$는 많아야 하나이다.
:::

:::hint
(3)에서 한쪽은 동형 정리이고, 다른 쪽은 동형사상이 극대 토랄 부분대수를 극대 토랄 부분대수로 보낸다는 것과 (2)이다.
:::

:::proof
"정칙의 (n)"은 [[regular-elements-of-a-semisimple-lie-algebra|반단순 리 대수의 정칙 원소]]의 (n)이다. 퇴화도, $L^{\mathrm{reg}}$, $L$의 열린집합도 그 항목의 것이고, $C_L(x)$는 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 중심화이다.

**1의 증명.** $L = \{0_L\}$이면 $\mathfrak{t}_1 = \mathfrak{t}_2 = \{0_L\}$이고 $g = i_L$로 둔다. $L \ne \{0_L\}$이라 하자. 정칙의 (5)에 의해 $x \in L^{\mathrm{reg}}$이면 $C_L(x)$는 극대 토랄 부분대수이다. $x, y \in L^{\mathrm{reg}}$에 대하여 $g(C_L(x)) = C_L(y)$인 $g \in \mathcal{E}(L)$이 있을 때 $x \sim y$로 쓴다. $\mathcal{E}(L)$은 군이므로 $\sim$는 $L^{\mathrm{reg}}$ 위의 [[equivalence-relation|동치관계]]이다. $g \in \mathcal{E}(L)$이면 $g(C_L(x)) = C_L(g(x))$이다.

*동치류는 $L$의 열린집합이다.* $x \in L^{\mathrm{reg}}$이고 $\mathfrak{t} = C_L(x)$라 하자. $x \in \mathfrak{t} \cap L^{\mathrm{reg}}$이므로 정칙의 (4)에 의해 $\mathfrak{t}$에 관한 모든 근 $\alpha$에서 $\alpha(x) \ne 0$이다. 정칙의 (3)에 의해 $x \in W$인 열린집합 $W$가 있어, 모든 $z \in W$는 $g \in \mathcal{E}(L)$과 $h \in \mathfrak{t}$에 대한 $g(h)$이다. $z \in W \cap L^{\mathrm{reg}}$이면 정칙의 (1)에 의해 $h$도 정칙이고, 정칙의 (5)에 의해 $C_L(h) = \mathfrak{t}$이다. 따라서
$$
\begin{aligned}
C_L(z) &= g(C_L(h)) \\
&= g(\mathfrak{t}) = g(C_L(x))
\end{aligned}
$$
이고 $z \sim x$이다. 정칙의 (2)의 (i)에 의해 $W \cap L^{\mathrm{reg}}$는 $x$를 품는 열린집합이고 $x$의 동치류에 포함된다. 동치류의 점마다 이런 열린집합이 있으므로 동치류는 열린집합이다.

*정칙 원소만 지나는 길.* $p, q \in L^{\mathrm{reg}}$라 하자. 정칙의 (2)의 (ii)에 의해
$$
B = \{b \in \mathbb{C} : p + b(q - p) \notin L^{\mathrm{reg}}\}
$$
는 유한집합이고, $0, 1 \notin B$이다. 실수 $s$와 $t$에 대하여 $\gamma_s(t) = t + st(1 - t)\mathrm{i}$로 둔다. $b \in B$라 하고, $0 \le t \le 1$인 $t$와 실수 $s$에서 $\gamma_s(t) = b$라 하자. $t$는 $b$의 실수부이다. $\gamma_s(0) = 0$, $\gamma_s(1) = 1$은 $B$의 원소가 아니므로 $0 < t < 1$이고, $s$는 $b$의 허수부를 $t(1 - t)$로 나눈 것이다. 곧 $b$마다 이런 $s$는 많아야 하나이다. $B$의 원소의 개수를 $m$이라 하면, $m + 1$개의 수 $0, 1, \dots, m$ 가운데 어느 $b \in B$에 대한 것도 아닌 것이 있다. 그 가운데 가장 작은 것을 $s$라 하면, $0 \le t \le 1$인 모든 $t$에서
$$
c(t) = p + \gamma_s(t)(q - p) \in L^{\mathrm{reg}}
$$
이다.

*끝맺기.* $L$의 기저를 잡아 $L$을 $\mathbb{R}^{2N}$과 짝지으면($N = \dim_{\mathbb{C}} L$) $t \in \mathbb{R}$를 $c(t)$로 보내는 함수의 성분은 $t$의 실계수 다항식이므로 이 함수는 연속이다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]). $p$의 동치류를 $U$, 나머지 동치류의 합집합을 $U'$이라 하자. 둘은 만나지 않는 열린집합이고 합집합은 $L^{\mathrm{reg}}$이다. $c$에 의한 $U$와 $U'$의 역상 $A$와 $A'$은 $\mathbb{R}$의 열린집합이고 $[0, 1] \subseteq A \cup A'$, $A \cap A' = \emptyset$이다. $[0, 1]$은 $\mathbb{R}$의 연결 부분집합이므로([[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)), [[connected-space|연결공간]]의 (4)의 (i)에 의해 $[0, 1] \subseteq A$이거나 $[0, 1] \subseteq A'$이다. $c(0) = p \in U$이므로 $[0, 1] \subseteq A$이고 $q = c(1) \in U$이다. 곧 $p \sim q$이다.

그러므로 $L^{\mathrm{reg}}$의 임의의 두 원소는 동치이다. 정칙의 (5)에 의해 $\mathfrak{t}_1 = C_L(p)$, $\mathfrak{t}_2 = C_L(q)$인 $p, q \in L^{\mathrm{reg}}$가 있으므로 $g(\mathfrak{t}_1) = \mathfrak{t}_2$인 $g \in \mathcal{E}(L)$이 있다.

**2의 증명.** (1)의 $g$는 $L$에서 $L$로의 리 대수의 동형사상이고 $g(\mathfrak{t}_1) = \mathfrak{t}_2$이다. [[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]]의 (6)에 의해 두 근계는 동형이다.

**3의 증명.** $\varphi : L \to L'$이 리 대수의 동형사상이고 $\mathfrak{t}$가 $L$의 극대 토랄 부분대수이면, $\varphi(\mathfrak{t})$는 $L'$의 극대 토랄 부분대수이고([[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]]의 (7)) $\mathfrak{t}$에 관한 $L$의 근계와 $\varphi(\mathfrak{t})$에 관한 $L'$의 근계는 동형이다([[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]]의 (6)). 거꾸로 두 근계가 동형이면 [[isomorphism-theorem-for-semisimple-lie-algebras|반단순 리 대수의 동형 정리]]의 (2)에 의해 $L$과 $L'$은 동형이다. $L$과 $L'$이 $\{0\}$이 아니면 두 근계는 공집합이 아니므로([[root-space-decomposition|반단순 리 대수의 근 공간 분해]]의 (4)) 마지막 문장은 [[cartan-matrix-determines-the-root-system|카르탕 행렬은 근계를 정한다]]의 (3)이다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_2(\mathbb{C})$에서 두 극대 토랄 부분대수를 옮기기]
$e = E_{1,2}$, $h = E_{1,1} - E_{2,2}$, $f = E_{2,1}$이라 합시다. $\mathfrak{t}_1 = \operatorname{span}_{\mathbb{C}}(h)$와 $\mathfrak{t}_2 = \operatorname{span}_{\mathbb{C}}(h - 2e)$는 둘 다 극대 토랄 부분대수입니다. $\exp(\operatorname{ad}(e))(h) = h - 2e$이므로 $g = \exp(\operatorname{ad}(e))$가 $\mathfrak{t}_1$을 $\mathfrak{t}_2$로 보냅니다.
:::

:::example[대칭인 자리의 부분대수]
$\mathfrak{sl}_2(\mathbb{C})$에서 $\mathfrak{t}_2 = \operatorname{span}_{\mathbb{C}}(e + f)$도 극대 토랄 부분대수입니다. $e + f$의 고윳값이 $1$, $-1$이기 때문입니다. $h$에 $\exp(\operatorname{ad}(-\frac{1}{2}e))$를 쓰면 $h + e$가 되고, 이어서 $\exp(\operatorname{ad}(f))$를 쓰면
$$
\begin{aligned}
&(h + 2f) + (e - h - f) \\
&= e + f
\end{aligned}
$$
가 됩니다. 따라서 두 자기동형의 합성이 $\mathfrak{t}_1 = \operatorname{span}_{\mathbb{C}}(h)$를 $\mathfrak{t}_2$로 보냅니다.
:::

:::counterexample[극대가 아닌 토랄 부분대수는 차원이 같아도 켤레가 아닐 수 있다]
$\mathfrak{sl}_3(\mathbb{C})$에서 $T_1 = \operatorname{span}_{\mathbb{C}}(\operatorname{diag}(1, 0, -1))$과 $T_2 = \operatorname{span}_{\mathbb{C}}(\operatorname{diag}(1, 1, -2))$는 $1$차원 토랄 부분대수입니다. 리 대수의 자기동형은 중심화를 중심화로 보내는데, $T_1$의 중심화는 $2$차원이고 $T_2$의 중심화는 $4$차원입니다. 그러므로 $T_1$을 $T_2$로 보내는 자기동형은 없습니다.
:::

:::counterexample[$\mathbb{R}$ 위에서는 같은 방법이 통하지 않는다]
$\mathfrak{sl}_2(\mathbb{R})$에서 $A = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$과 $B = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$를 봅시다. 둘 다 중심화가 $1$차원이고, $\operatorname{ad}(A)$의 고윳값은 $0, 2, -2$, $\operatorname{ad}(B)$의 복소수 고윳값은 $0, 2\mathrm{i}, -2\mathrm{i}$입니다. $\mathbb{R}A$를 $\mathbb{R}B$로 보내는 $\mathfrak{sl}_2(\mathbb{R})$의 자기동형이 있다면 $\operatorname{ad}(A)$의 고윳값의 실수배가 $\operatorname{ad}(B)$의 고윳값이어야 하므로 그런 자기동형은 없습니다. 행렬식이 $0$이 아닌 원소 가운데 $A$에서 $B$로 가는 길은 행렬식의 부호가 바뀌는 자리에서 막힙니다.
:::

## 확인 질문

:::check[$L$의 계수와 $L$의 근계의 계수는 같은가?]
같습니다. $L$의 계수는 극대 토랄 부분대수의 차원이고([[regular-elements-of-a-semisimple-lie-algebra|반단순 리 대수의 정칙 원소]]의 (4)), 근계의 계수는 근계가 놓인 실벡터공간의 차원으로 역시 $\dim_{\mathbb{C}} \mathfrak{t}$입니다.
:::

:::check[길을 고를 때 $s$를 "$B$를 피하는 실수 하나"로 잡지 않고 $0, 1, \dots, m$ 가운데 가장 작은 것으로 잡은 까닭은 무엇인가?]
피하는 $s$가 있다는 것을 개수로 보이면서 어느 것을 쓰는지도 정해 주기 때문입니다. $B$의 원소 하나가 막는 $s$는 많아야 하나이므로 $m + 1$개를 놓으면 적어도 하나가 남습니다.
:::
