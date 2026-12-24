---
title: 등거리사상은 반사 셋 이하의 합성이다
title_en: Every Isometry Is a Product of at Most Three Reflections
aliases: [반사의 합성, three reflections theorem, products of hyperbolic reflections]
kind: theorem
field: geometry
msc: ["51M10", "51F15"]
level: undergrad
summary: "상반평면의 쌍곡 등거리사상은 모두 쌍곡 반사 세 개 이하의 합성이다. 반사의 개수가 짝수인지 홀수인지는 등거리사상의 식에 켤레가 드는지로 정해진다. 한 점을 고정하는 등거리사상은 그 점을 지나는 직선에 대한 반사 두 개 이하의 합성이고, 첫 직선은 그 점을 지나는 아무 직선으로 잡을 수 있다."
requires: [function-composition, inverse-function, group, finite-product-in-a-group, subgroup-generated-by-a-subset, mathematical-induction, hyperbolic-distance, hyperbolic-line, hyperbolic-isometry, isometries-of-the-half-plane, hyperbolic-reflection]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, D Reflection across a line, 5.9 Exercise, p.39; E Direct and indirect motions, 5.11 Exercise, p.41; Hints 5.11, p.180–181"
    checked: original
    note: "평면의 등거리사상이 모두 세 개 이하의 반사의 합성이라는 연습문제이다. 출처의 풀이는 한 직선 위에 있지 않은 세 점의 상을 수직이등분선에 대한 반사로 하나씩 되돌린다. (1)의 증명은 같은 길이고, 두 점을 되돌린 뒤 남는 것이 항등함수이거나 한 직선에 대한 반사라는 것을 쓴다. 이어지는 문단은 반사의 합성이 direct 인지 indirect 인지를 개수로 따지는데, 각의 부호로 정의한 것이고 (2)는 식의 꼴로 나눈 것이다. 5.9 는 한 점에서 만나는 두 직선에 한 점을 각각 반사한 두 상이 두 직선 사이의 각의 두 배를 이룬다는 연습문제이다. (3)의 (ii)처럼 한 점을 지나는 두 직선에 대한 반사를 잇는 경우이고, 이 항목은 각을 말하지 않는다."
  - ref: martelli-geometric-topology
    loc: "2.1.4 Reflections, Proposition 2.1.11, p.48; 2.1.10 Isometries of the conformal models, Proposition 2.1.29, p.56–57; 2.3.2 Möbius transformations of H², Proposition 2.3.6, p.66"
    checked: original
    note: "출처는 초평면에 대한 반사가 등거리사상의 군을 생성한다는 것을 아무 차원에서 보인다. 한 점을 다른 점으로 보내는 반사로 두 점을 잇는 선분의 중점에서 직교하는 초평면을 쓰고, 한 점을 고정하는 것은 직교행렬이 반사의 곱이라는 것으로 다룬다. 차원이 2 이면 (4)이다. 2.3.6 은 상반평면을 보존하는 뫼비우스 변환과 반변환의 군이 실수축과 직교하는 원과 직선에 대한 반전과 반사로 생성된다는 것이고, (4)를 식의 꼴로 말한 것이다."
  - ref: shifrin-differential-geometry
    loc: "Exercises 3.2 의 14(a), p.99"
    checked: original
    note: "방향을 보존하는 등거리사상이 모두 평행이동 z + b, T₂(z) = −1/z, 확대 cz(c > 0)의 합성이라는 연습문제이다. 출처가 쓰는 조각은 반사가 아니다. (4)와 같은 물음에 다른 생성 집합으로 답한 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 직선은 [[hyperbolic-line|쌍곡 직선]], 군 $\operatorname{Isom}(\mathfrak{H})$와 $h_A$ 꼴, $\overline{h}_M$ 꼴은 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], 쌍곡 직선 $L$에 대한 쌍곡 반사 $\operatorname{Ref}_L$은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 것이다. $n$이 $0$ 이상인 정수일 때 **쌍곡 반사 $n$개의 합성**은 쌍곡 직선 $L_1, \dots, L_n$에 대한
$$
\operatorname{Ref}_{L_1} \circ \cdots \circ \operatorname{Ref}_{L_n}
$$
이다. 곧 군 $\operatorname{Isom}(\mathfrak{H})$에서의 [[finite-product-in-a-group|유한 곱]]이고, $n = 0$이면 항등함수이다. 같은 직선이 되풀이되어도 된다.

다음이 성립한다. 아래에서 $f \in \operatorname{Isom}(\mathfrak{H})$이다.

1. (**셋 이하**) $f$는 쌍곡 반사 $n$개의 합성이다. 여기서 $n$은 $0 \le n \le 3$인 어떤 정수이다.
2. (**짝수와 홀수**) $f$가 쌍곡 반사 $n$개의 합성일 때, $f$가 $h_A$ 꼴인 것은 정확히 $n$이 짝수일 때이고 $\overline{h}_M$ 꼴인 것은 정확히 $n$이 홀수일 때이다. 따라서 $h_A$ 꼴인 $f$는 쌍곡 반사 두 개의 합성이고, $\overline{h}_M$ 꼴인 $f$는 쌍곡 반사이거나 쌍곡 반사 세 개의 합성이다.
3. (**한 점을 고정할 때**) $p \in \mathfrak{H}$이고 $f(p) = p$라 하자.
   - (i) $f$가 $\overline{h}_M$ 꼴이면 $f = \operatorname{Ref}_L$이고 $p \in L$인 쌍곡 직선 $L$이 정확히 하나 있다.
   - (ii) $f$가 $h_A$ 꼴이고 $K$가 $p$를 지나는 쌍곡 직선이면, $f = \operatorname{Ref}_L \circ \operatorname{Ref}_K$인 쌍곡 직선 $L$이 정확히 하나 있고 $p \in L$이다. $f = \operatorname{Ref}_K \circ \operatorname{Ref}_{L'}$인 쌍곡 직선 $L'$도 정확히 하나 있고 $p \in L'$이다.
4. (생성) $\operatorname{Isom}(\mathfrak{H})$는 쌍곡 반사 전체의 집합으로 [[subgroup-generated-by-a-subset|생성]]된다.
:::

:::english
Hyperbolic lines, the group $\operatorname{Isom}(\mathfrak{H})$, isometries of the form $h_A$ and of the form $\overline{h}_M$, and the hyperbolic reflection $\operatorname{Ref}_L$ in a hyperbolic line $L$ are those of their entries. For an integer $n \ge 0$, a **composition of $n$ hyperbolic reflections** is
$$
\operatorname{Ref}_{L_1} \circ \cdots \circ \operatorname{Ref}_{L_n}
$$
for hyperbolic lines $L_1, \dots, L_n$. In other words, it is a finite product in the group $\operatorname{Isom}(\mathfrak{H})$, and it is the identity if $n = 0$. The same line may be repeated.

The following hold. Below, $f \in \operatorname{Isom}(\mathfrak{H})$.

1. (**At most three**) $f$ is a composition of $n$ hyperbolic reflections for some integer $n$ with $0 \le n \le 3$.
2. (**Even and odd**) If $f$ is a composition of $n$ hyperbolic reflections, then $f$ is of the form $h_A$ if and only if $n$ is even, and of the form $\overline{h}_M$ if and only if $n$ is odd. Hence an $f$ of the form $h_A$ is a composition of two hyperbolic reflections, and an $f$ of the form $\overline{h}_M$ is a hyperbolic reflection or a composition of three hyperbolic reflections.
3. (**Fixing a point**) Let $p \in \mathfrak{H}$ and $f(p) = p$.
   - (i) If $f$ is of the form $\overline{h}_M$, there is exactly one hyperbolic line $L$ with $f = \operatorname{Ref}_L$ and $p \in L$.
   - (ii) If $f$ is of the form $h_A$ and $K$ is a hyperbolic line through $p$, there is exactly one hyperbolic line $L$ with $f = \operatorname{Ref}_L \circ \operatorname{Ref}_K$, and $p \in L$. There is also exactly one hyperbolic line $L'$ with $f = \operatorname{Ref}_K \circ \operatorname{Ref}_{L'}$, and $p \in L'$.
4. (Generation) $\operatorname{Isom}(\mathfrak{H})$ is generated by the set of all hyperbolic reflections.
:::

## 직관

등거리사상이 옮겨 놓은 것을 거울만으로 되돌려 봅시다. 점 $i$가 엉뚱한 곳에 가 있으면, 그 점과 $i$의 수직이등분선을 거울로 삼아 한 번 뒤집어 제자리에 놓습니다. 이제 $2i$가 제자리에 없으면 다시 그 점과 $2i$의 수직이등분선에서 뒤집습니다. 이때 $i$가 흔들릴 것 같지만, $i$는 두 점에서 같은 거리에 있으므로 거울 위에 있고 움직이지 않습니다. 두 점이 제자리에 놓이면 남은 일은 허수축에서 뒤집거나 그대로 두는 것뿐입니다. 거울을 많아야 세 번 썼습니다.

반사 하나마다 식에 켤레가 한 번 들어가므로, 반사의 개수가 짝수이면 켤레가 사라지고 홀수이면 남습니다. 개수 자체는 정해져 있지 않지만 짝수인지 홀수인지는 정해져 있습니다.

한 점을 고정하는 $h_A$ 꼴은 그 점을 지나는 두 거울의 합성이고, 거울 하나는 마음대로 고를 수 있습니다. 두 거울을 그 점 둘레로 함께 돌려도 합성이 같기 때문입니다.

## 증명

:::idea
수직이등분선에 대한 반사로 $f(i)$를 $i$로, 그다음 $2i$의 상을 $2i$로 되돌린다. 둘을 고정하는 등거리사상은 항등함수와 허수축에 대한 반사뿐이다.
:::

:::hint[둘째 반사]
첫 반사를 한 뒤의 사상 $f_1$은 $i$를 고정합니다. $d_{\mathfrak{H}}(i, f_1(2i)) = d_{\mathfrak{H}}(i, 2i)$이므로 $i$는 $f_1(2i)$와 $2i$의 수직이등분선에 듭니다.
:::

:::hint[한 점을 고정할 때]
$f \circ \operatorname{Ref}_K$가 어떤 꼴인지, 어떤 점을 고정하는지 보세요.
:::

:::proof
"전체 (5)"는 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], "반사 (5)"는 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 번호이다. 반사 (1)에 의해 쌍곡 반사는 두 번 합성하면 항등함수이므로, $g = \operatorname{Ref}_L \circ f$이면 $f = \operatorname{Ref}_L \circ g$이다.

**한 점씩 되돌리기.** $p$, $q$가 $\mathfrak{H}$의 서로 다른 점이고 $f(p) = p$라 하자. $f(q) = q$이면 $f_1 = f$로 둔다. $f(q) \ne q$이면 $f(q)$와 $q$의 쌍곡 수직이등분선을 $B$라 하고 $f_1 = \operatorname{Ref}_B \circ f$로 둔다. 반사 (5)에 의해 $f_1(q) = q$이다. $d_{\mathfrak{H}}(p, f(q)) = d_{\mathfrak{H}}(f(p), f(q)) = d_{\mathfrak{H}}(p, q)$이므로 $p \in B$이고 $f_1(p) = p$이다. 어느 경우나 $f_1$은 $p$와 $q$를 고정하므로, 반사 (2)에 의해 $f_1$은 항등함수이거나 $p$와 $q$를 지나는 쌍곡 직선 $K_0$에 대한 $\operatorname{Ref}_{K_0}$이다. 따라서 $f$는 $p$를 지나는 쌍곡 직선에 대한 쌍곡 반사 두 개 이하의 합성이다.

**1의 증명.** $f(i) = i$이면 앞 문단을 $p = i$, $q = 2i$에 쓴다. $f(i) \ne i$이면 $f(i)$와 $i$의 쌍곡 수직이등분선 $B$에 대하여 $g = \operatorname{Ref}_B \circ f$가 $i$를 고정하므로 $g$는 쌍곡 반사 두 개 이하의 합성이고, $f = \operatorname{Ref}_B \circ g$는 세 개 이하의 합성이다.

**2의 증명.** 항등함수는 $h_{I_2}$이고 쌍곡 반사는 $\overline{h}_M$ 꼴이다(반사 (1)). $h_A$ 꼴의 사상에 $\overline{h}_M$ 꼴을 합성하면 $\overline{h}_M$ 꼴이고, $\overline{h}_M$ 꼴에 $\overline{h}_M$ 꼴을 합성하면 $h_A$ 꼴이다(전체 (3)). $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 쌍곡 반사 $n$개의 합성은 $n$이 짝수이면 $h_A$ 꼴, 홀수이면 $\overline{h}_M$ 꼴이고, 전체 (1)에 의해 두 꼴은 겹치지 않는다. $f$가 $h_A$ 꼴이면 (1)의 $n$은 $0$이거나 $2$이다. $n = 0$이면 $f$는 항등함수이고 $\operatorname{Ref}_L \circ \operatorname{Ref}_L$이다. $f$가 $\overline{h}_M$ 꼴이면 $n$은 $1$이거나 $3$이다.

**3의 증명.** (i) 첫 문단에 의해($q$는 $p$와 다른 아무 점, 예컨대 $p + i$) $f$는 $p$를 지나는 쌍곡 직선에 대한 쌍곡 반사 $n$개의 합성이고 $n \le 2$이다. (2)에 의해 $n = 1$이다. 반사 (2)에 의해 $L$은 하나뿐이다. (ii) $f \circ \operatorname{Ref}_K$는 $\overline{h}_M$ 꼴이고 $p$를 고정하므로 (i)에 의해 $f \circ \operatorname{Ref}_K = \operatorname{Ref}_L$이고 $p \in L$인 $L$이 정확히 하나 있다. 이 등식은 $f = \operatorname{Ref}_L \circ \operatorname{Ref}_K$와 같은 말이다. 둘째 문장은 $\operatorname{Ref}_K \circ f$에 같은 말을 쓴 것이다.

**4의 증명.** (1)에 의해 모든 $f$가 쌍곡 반사의 유한 곱이므로 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 정의에 의해 생성된 부분군은 전체이다.
:::

## 예시와 반례

:::example[가로로 미는 사상을 두 반사로]
$f(z) = z + 1$은 세로 쌍곡 직선 둘에 대한 쌍곡 반사의 합성입니다. $K$가 $\operatorname{Re} z = 0$, $L$이 $\operatorname{Re} z = \tfrac12$이면 $\operatorname{Ref}_K(z) = -\overline{z}$, $\operatorname{Ref}_L(z) = 1 - \overline{z}$이고
$$
\operatorname{Ref}_L(\operatorname{Ref}_K(z)) = 1 + z
$$
입니다. $K$를 $\operatorname{Re} z = 5$로, $L$을 $\operatorname{Re} z = \tfrac{11}{2}$로 바꾸어도 합성은 같습니다.
:::

:::example[i 를 고정하는 사상과 고르는 직선]
$f(z) = -1/z$는 $h_A$ 꼴이고 $i$를 고정합니다. $K$를 허수축으로 잡으면 $f(\operatorname{Ref}_K(z)) = 1/\overline{z}$이므로 (3)의 (ii)의 $L$은 $|z| = 1$입니다. $K$를 $|z| = 1$로 잡으면 $f(1/\overline{z}) = -\overline{z}$이므로 $L$은 허수축입니다. 두 반사는 이 경우 차례를 바꾸어도 합성이 같습니다.
:::

:::counterexample[두 개로는 모자라는 등거리사상]
$f(z) = 1 + \dfrac{1}{\overline{z}}$는 $M = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$에 대한 $\overline{h}_M$이고 $\det M = -1$입니다. $f(z) = z$이면 $|z|^2 = \overline{z} + 1$이어서 $\overline{z}$가 실수이어야 하므로 $\mathfrak{H}$에 고정점이 없습니다. 쌍곡 반사에는 고정점이 있으므로 $f$는 쌍곡 반사가 아니고, (2)에 의해 두 개 이하로는 적을 수 없습니다. 이 $f$에는 반사 세 개가 필요합니다.
:::

:::counterexample[개수는 등거리사상이 정하지 않는다]
항등함수는 쌍곡 반사 $0$개의 합성이면서 $\operatorname{Ref}_L \circ \operatorname{Ref}_L$, 곧 두 개의 합성이고, 네 개의 합성이기도 합니다. (2)가 정하는 것은 개수가 아니라 개수의 홀짝입니다.
:::

## 확인 질문

:::check[쌍곡 반사 다섯 개의 합성은 쌍곡 반사 세 개 이하로 줄일 수 있는가?]
있습니다. (1)에 의해 세 개 이하의 합성이고, (2)에 의해 그 개수는 홀수이므로 하나이거나 셋입니다.
:::

:::check[$p$를 고정하는 쌍곡 등거리사상 가운데 $\overline{h}_M$ 꼴인 것은 모두 쌍곡 반사인가?]
그렇습니다. (3)의 (i)입니다. $\mathfrak{H}$에 고정점이 하나라도 있는 $\overline{h}_M$ 꼴은 그 점을 지나는 쌍곡 직선에 대한 반사입니다.
:::
