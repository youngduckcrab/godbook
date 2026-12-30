---
title: 교차 준동형
title_en: Crossed Homomorphisms
aliases: [교차 준동형, 주 교차 준동형, 꼬인 준동형, 1-코사이클, crossed homomorphism, principal crossed homomorphism, derivation, 1-cocycle]
kind: definition
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 군 G 에서 G-가군 A 로 가는 함수 가운데 곱을 작용이 끼어든 합으로 바꾸는 것을 교차 준동형이라 한다. 거듭제곱에서의 값, 값이 같을 조건, 생성 집합에서의 값으로 정해진다는 것을 정리하고, 주 교차 준동형으로 나눈 몫이 1차 코호몰로지 군임을 본다.
requires: [group, g-module, cohomology-groups-of-a-group, invariants-and-norm-map, low-degree-cocycles, subgroup, left-coset, subgroup-generated-by-a-subset, stabilizer-and-fixed-points, normal-subgroup, first-isomorphism-theorem]
sources:
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 1-cocycle 의 정의와 그 뒤의 예, 연습문제 (xca:1cocycle), Lemma (lem:1cocycle), schur_zassenhaus.tex:249–317"
    checked: original
    note: "출처는 군 Q 가 자기동형으로 작용하는 군 K(아벨군이 아니어도 된다)에 대하여 φ(xy) = φ(x)(x · φ(y)) 인 함수를 1-cocycle 이라 한다. 예는 k 를 정하고 x 를 [k, x] = kxk⁻¹x⁻¹ 로 보내는 함수가 1-cocycle 이라는 것으로, 덧셈 표기로 쓰면 주 교차 준동형이다. 연습문제는 φ(1) = 1, 역원에서의 값, 값이 1 인 원소 전체가 부분군이라는 것이고, Lemma 는 G 가 정규부분군 N 에 켤레로 작용할 때 φ(x) = φ(y) 인 것이 xK = yK 와 같다는 것이다. 이 항목의 (1)의 앞부분과 (2)이며, 이 항목은 아벨군 계수에서만 덧셈 표기로 적는다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.1절, 비동차 코사슬을 말하는 문단 p.14"
    checked: original
    note: "출처는 1-코사이클을 crossed homomorphism 이라 부르고 ϕ(gh) = gϕ(h) + ϕ(g) 를 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $A$가 [[g-module|G-가군]]이라 하자. $Z^1(G, A)$, $B^1(G, A)$, $H^1(G, A)$와 코호몰로지류 $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이고, $d^0a$는 각 $g$를 $ga - a$로 보내는 함수이다. 불변원의 군 $A^G$는 [[invariants-and-norm-map|불변원과 노름 사상]]의 것이다.

함수 $f : G \to A$가 **교차 준동형**(crossed homomorphism)인 것은 정확히 모든 $g, h \in G$에서
$$
f(gh) = f(g) + g\,f(h)
$$
일 때이다. $a \in A$에 대한 $d^0a$를 **주 교차 준동형**(principal crossed homomorphism)이라 한다. [[low-degree-cocycles|낮은 차수의 코사이클]]의 (1)에 의해 교차 준동형은 $1$-코사이클과 같은 것이고, 주 교차 준동형은 $1$-코경계와 같은 것이다. 따라서 $Z^1(G, A)$는 교차 준동형 전체의 군이고 $H^1(G, A)$는 교차 준동형의 군을 주 교차 준동형의 부분군으로 나눈 몫군이다.

교차 준동형 $f$에 대하여 $K_f = \{g \in G : f(g) = 0\}$으로 둔다. 다음이 성립한다. $f$는 교차 준동형이다.

1. (계산) $f(e) = 0$이고 모든 $g \in G$에서 $f(g^{-1}) = -g^{-1}f(g)$이다. $n \ge 0$인 모든 정수 $n$에서
   $$
   \begin{aligned}
   f(g^n) &= \sum_{i=0}^{n-1} g^i f(g), \\
   f(g^{-n}) &= -\sum_{i=1}^{n} g^{-i} f(g)
   \end{aligned}
   $$
   이다.
2. (값이 같을 조건) $K_f$는 $G$의 [[subgroup|부분군]]이고, $x, y \in G$에 대하여 $f(x) = f(y)$인 것은 정확히 $xK_f = yK_f$일 때이다. 따라서 $xK_f$를 $f(x)$로 보내는 함수는 왼쪽 [[left-coset|잉여류]] 전체의 집합 $G/K_f$에서 $f(G)$로의 전단사이다.
3. (생성 집합) $S$가 $G$의 [[subgroup-generated-by-a-subset|생성 집합]]이고 $f'$도 교차 준동형이며 모든 $s \in S$에서 $f(s) = f'(s)$이면 $f = f'$이다.
4. (주 교차 준동형) $a, b \in A$에 대하여 $d^0a = d^0b$인 것은 정확히 $a - b \in A^G$일 때이고, $a + A^G$를 $d^0a$로 보내는 함수는 $A/A^G$에서 $B^1(G, A)$로의 군의 동형사상이다. $K_{d^0a}$는 $a$의 [[stabilizer-and-fixed-points|안정자]]이다.
5. (자명하게 작용하는 정규부분군) $N$이 $G$의 [[normal-subgroup|정규부분군]]이고 모든 $n \in N$, $a \in A$에서 $na = a$이면, $f$를 $N$으로 제한한 함수는 군 준동형 $N \to A$이고 모든 $g \in G$, $n \in N$에서 $f(gng^{-1}) = g\,f(n)$이다.
:::

:::english
Let $G$ be a group with identity $e$ and let $A$ be a $G$-module. $Z^1(G, A)$, $B^1(G, A)$, $H^1(G, A)$ and cohomology classes $[f]$ are those of the entry on cohomology groups, and $d^0a$ is the function sending each $g$ to $ga - a$. The group of invariants is $A^G$.

A function $f : G \to A$ is a **crossed homomorphism** exactly when, for all $g, h \in G$,
$$
f(gh) = f(g) + g\,f(h).
$$
For $a \in A$ the function $d^0a$ is called a **principal crossed homomorphism**. By (1) of the entry on cocycles in low degrees, crossed homomorphisms are the same as $1$-cocycles and principal ones the same as $1$-coboundaries. Hence $Z^1(G, A)$ is the group of all crossed homomorphisms and $H^1(G, A)$ is its quotient by the subgroup of principal ones.

For a crossed homomorphism $f$ put $K_f = \{g \in G : f(g) = 0\}$. The following hold, where $f$ is a crossed homomorphism.

1. (Computation) $f(e) = 0$, and $f(g^{-1}) = -g^{-1}f(g)$ for all $g \in G$. For every integer $n \ge 0$,
   $$
   \begin{aligned}
   f(g^n) &= \sum_{i=0}^{n-1} g^i f(g), \\
   f(g^{-n}) &= -\sum_{i=1}^{n} g^{-i} f(g).
   \end{aligned}
   $$
2. (Equal values) $K_f$ is a subgroup of $G$, and for $x, y \in G$ we have $f(x) = f(y)$ exactly when $xK_f = yK_f$. Hence the function sending $xK_f$ to $f(x)$ is a bijection from the set $G/K_f$ of left cosets to $f(G)$.
3. (Generating sets) If $S$ generates $G$, $f'$ is also a crossed homomorphism and $f(s) = f'(s)$ for all $s \in S$, then $f = f'$.
4. (Principal crossed homomorphisms) For $a, b \in A$ we have $d^0a = d^0b$ exactly when $a - b \in A^G$, and the function sending $a + A^G$ to $d^0a$ is an isomorphism of groups from $A/A^G$ to $B^1(G, A)$. $K_{d^0a}$ is the stabilizer of $a$.
5. (Normal subgroups acting trivially) If $N$ is a normal subgroup of $G$ with $na = a$ for all $n \in N$, $a \in A$, then the restriction of $f$ to $N$ is a group homomorphism $N \to A$, and $f(gng^{-1}) = g\,f(n)$ for all $g \in G$, $n \in N$.
:::

## 직관

준동형 $G \to A$는 $f(gh) = f(g) + f(h)$인 함수입니다. $G$가 $A$에 작용하면 한 가지를 고친 조건이 자연스럽게 나옵니다. $g$를 한 다음의 값 $f(g)$에 $h$의 값을 더할 때, $h$의 값도 $g$만큼 움직여 놓고 더하는 것입니다. 작용이 자명하면 움직임이 없으므로 보통의 준동형입니다.

가장 쉬운 예는 $a \in A$ 하나를 정하고 "$g$가 $a$를 얼마나 움직이는가"를 재는 함수 $ga - a$입니다. $gh$가 $a$를 움직인 양은 $g$가 움직인 양 $ga - a$에, $h$가 움직인 양을 $g$로 옮긴 $g(ha - a)$를 더한 것입니다. 이런 함수가 주 교차 준동형이고, $H^1(G, A)$는 이렇게 설명되지 않는 교차 준동형이 얼마나 있는지를 잽니다.

(2)는 준동형에서 "값이 같은 것은 정확히 핵의 같은 잉여류에 들 때"라는 것과 닮았습니다. 다만 $K_f$는 정규부분군이 아닐 수 있고 $f(G)$는 $A$의 부분군이 아닐 수 있습니다.

## 증명

:::idea
모두 교차 준동형의 등식에 알맞은 원소를 넣는 계산이다. (3)은 두 교차 준동형의 차도 교차 준동형이고 (2)의 $K$가 부분군이라는 데서 나온다.
:::

:::hint
(2)에서는 $y = x(x^{-1}y)$로 적고 등식을 쓴다.
:::

:::proof
**(1)** 처음 두 등식은 낮은 차수의 코사이클의 (1)이다. 셋째 등식은 $n$에 대한 귀납법으로 보인다. $n = 0$이면 양쪽이 $0$이다. $n$에서 성립하면
$$
\begin{aligned}
f(g^{n+1}) &= f(g^n) + g^nf(g) \\
&= \sum_{i=0}^{n} g^if(g)
\end{aligned}
$$
이다. 넷째 등식은
$$
\begin{aligned}
f(g^{-n}) &= -g^{-n}f(g^n) \\
&= -\sum_{i=0}^{n-1} g^{i-n}f(g)
\end{aligned}
$$
에서 $i$를 $n - i$로 바꾸어 적은 것이다.

**(2)** $e \in K_f$이다. $x, y \in K_f$이면 $f(xy) = f(x) + x\,f(y) = 0$이고 $f(x^{-1}) = -x^{-1}f(x) = 0$이므로 $K_f$는 부분군이다. $x, y \in G$이면 $y = x(x^{-1}y)$이므로
$$
f(y) = f(x) + x\,f(x^{-1}y)
$$
이다. 따라서 $f(x) = f(y)$인 것은 정확히 $x\,f(x^{-1}y) = 0$일 때, 곧 $f(x^{-1}y) = 0$일 때이고, 이것은 $x^{-1}y \in K_f$, 곧 $xK_f = yK_f$라는 것이다. 그러므로 $xK_f$를 $f(x)$로 보내는 함수가 잘 정해지고 단사이다. 상은 $f(G)$이다.

**(3)** $Z^1(G, A)$는 아벨군이므로 $f - f'$은 교차 준동형이다. (2)에 의해 $K_{f - f'}$은 $S$를 포함하는 부분군이다. $S$가 $G$를 생성하므로 부분집합으로 생성한 부분군의 (2)에 의해 $K_{f-f'} = G$이고, $f = f'$이다.

**(4)** $a$를 $d^0a$로 보내는 함수는 $A$에서 $B^1(G, A)$로의 전사인 군 준동형이다. $d^0a = 0$인 것은 정확히 모든 $g$에서 $ga = a$일 때이므로 그 핵은 $A^G$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 두 주장이 나온다. $(d^0a)(g) = 0$인 것은 정확히 $ga = a$일 때이므로 $K_{d^0a}$는 $a$의 안정자이다.

**(5)** $m, n \in N$이면 $f(mn) = f(m) + m\,f(n) = f(m) + f(n)$이다. $g \in G$, $n \in N$이라 하자. (1)에 의해 $gn\,f(g^{-1}) = -gng^{-1}f(g)$이고, $gng^{-1} \in N$이므로 이것은 $-f(g)$이다. 따라서
$$
\begin{aligned}
f(gng^{-1}) &= f(g) + g\,f(n) \\
&\quad + gn\,f(g^{-1}) \\
&= g\,f(n)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[평면의 회전이 만드는 교차 준동형]
$G = \{e, \sigma, \sigma^2\}$이 원소가 셋인 순환군이고, $\sigma$가 덧셈군 $\mathbb{C}$에 $\omega = -\tfrac{1}{2} + \tfrac{\sqrt{3}}{2}i$를 곱하는 것으로 작용한다고 합시다. $\omega^3 = 1$이므로 이런 작용이 있습니다. $a = 1$이면 $d^0a$의 값은 $e$에서 $0$, $\sigma$에서 $\omega - 1$, $\sigma^2$에서 $\omega^2 - 1$입니다. $(\omega - 1) + \omega(\omega - 1) = \omega^2 - 1$이므로 $f(\sigma^2) = f(\sigma) + \sigma f(\sigma)$가 확인됩니다. $1$을 고정하는 것은 $e$뿐이므로 $K_{d^0a} = \{e\}$이고, (2)대로 세 값은 서로 다릅니다.
:::

:::example[부호 작용에서의 값]
$G = (\mathbb{Z}, +)$가 $\mathbb{Z}$에 $n$이 짝수이면 $a$를 그대로 두고 홀수이면 $-a$로 보내는 것으로 작용한다고 합시다. 교차 준동형 $f$가 $f(1) = 1$이면 (1)에 의해 $f(2) = 1 - 1 = 0$, $f(3) = 1 - 1 + 1 = 1$이고, $f(n)$은 $n$이 짝수이면 $0$, 홀수이면 $1$입니다. $K_f = 2\mathbb{Z}$이고 $f(G) = \{0, 1\}$은 $\mathbb{Z}$의 부분군이 아닙니다.
:::

:::counterexample[정규부분군이 아닌 K]
$S_3$이 $\mathbb{Z}^3$에 자리를 바꾸는 것으로 작용한다고 합시다. 곧 $g$는 $i$번째 자리의 값을 $g(i)$번째 자리로 옮깁니다. $a = (1, 0, 0)$이면 $K_{d^0a}$는 $a$의 안정자, 곧 $1$을 고정하는 치환 두 개의 부분군이고, 이것은 $S_3$의 정규부분군이 아닙니다. 준동형의 핵은 언제나 정규부분군이므로 $d^0a$는 준동형이 아닙니다.
:::

:::counterexample[생성 집합이 아니면 값이 정하지 못한다]
(3)에서 $S$가 $G$를 생성한다는 가정을 뺄 수 없습니다. $G = \mathbb{Z}_2 \times \mathbb{Z}_2$가 $\mathbb{Z}_2$에 자명하게 작용하면 두 좌표를 읽는 준동형 $p_1$, $p_2$는 교차 준동형입니다. $S = \{([1], [1])\}$에서 두 함수의 값은 모두 $[1]$이지만 $p_1 \ne p_2$입니다.
:::

## 확인 질문

:::check[$f$가 교차 준동형이고 $g^2 = e$이면 $f(g)$는 어떤 등식을 만족하는가?]
(1)에 의해 $0 = f(g^2) = f(g) + g\,f(g)$이므로 $g\,f(g) = -f(g)$입니다. 작용이 자명하면 $f(g) + f(g) = 0$입니다.
:::

:::check[$A^G = A$이면 $B^1(G, A)$는 무엇인가?]
$\{0\}$입니다. (4)에 의해 $B^1(G, A) \cong A/A^G$이고 오른쪽의 원소가 하나입니다. 이때 $H^1(G, A)$의 원소는 준동형 $G \to A$와 하나씩 짝을 이룹니다.
:::
