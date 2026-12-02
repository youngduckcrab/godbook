---
title: 점을 빼서 위상동형이 아님을 보이기
title_en: Removing a Point to Distinguish Spaces
aliases: [한 점을 뺀 공간, 점 빼기 논법, 끊는 점, 실수와 평면은 위상동형이 아니다, removing a point, cut point argument, the line is not homeomorphic to the plane]
kind: theorem
field: topology
msc: ["54D05", "54C05"]
level: undergrad
summary: 위상동형사상은 한 점을 뺀 공간끼리의 위상동형사상으로 제한되므로, 빼도 연결로 남는 점들의 집합이 서로 대응한다. 이것으로 [0, 1], 반열린구간, 열린구간이 서로 위상동형이 아니고, ℝ 이 닫힌구간, 0 이상인 실수 전체, ℝ × ℝ 와 위상동형이 아님을 보인다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, homeomorphism-examples, image-and-preimage, preimage-and-set-operations, adding-or-removing-an-element, real-number-arithmetic, order-properties-of-reals, interval, topological-space, subspace-topology, homeomorphism, subspace-and-continuity, standard-topology-on-reals, metric-subspace-topology, max-metric-and-product-topology, connected-space, connected-subsets-of-reals, path-connected-space, continuous-image-of-path-connected, product-of-path-connected-spaces]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Connectedness 절의 Proposition(Sⁿ ≄ ℝ)과 증명 (content/connectedness.tex:134–139); Connected components and path-connected components 절의 Remark(연결 성분의 개수) (242–244); 연습문제 2.6 (content/exercises.tex:84)"
    checked: original
    note: "(1)과 (4)의 논법은 출처 Proposition(134–139: 위상동형사상 f : Sⁿ → ℝ 가 있으면 북극 p 를 뺀 Sⁿ ∖ {p} ≃ ℝⁿ 이 ℝ ∖ {f(p)} 와 위상동형이 되는데 ℝⁿ 은 연결이고 ℝ ∖ {f(p)} 는 연결이 아니다)와 같은 길이다. 출처는 f 를 한 점을 뺀 공간으로 제한한 것이 위상동형사상이라는 것을 증명 없이 쓰고, 이 항목은 그것을 (1)로 진술해 subspace-and-continuity 의 (5)로 보인다. (4)는 출처 연습문제 2.6(exercises.tex:84: n ≥ 1 이면 ℝⁿ ≄ ℝ 임을 보이라)의 n = 2 경우이다. 그 연습문제의 n = 1 에서는 ℝ¹ 과 ℝ 이 위상동형이므로, 이 항목은 n = 2 만 다룬다(이 강의와 그 선행 강의에는 일반 ℝⁿ 이 없다). (2)의 '빼도 연결로 남는 점들의 집합'과 (3)의 구간의 예는 출처 Remark(242–244: 연결 성분의 개수가 다른 두 공간은 위상동형이 아니다)와 같이 위상동형으로 보존되는 것을 세어 공간을 구별하는 발상이다. 출처의 명제와 연습문제에서 removing, remove, cut, minus, setminus 로 찾고 연습문제 Set #2 를 처음부터 읽은 범위에서 (2)와 (3)은 명제로 적혀 있지 않았다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Fuglede 연습문제 2.6 의 n ≥ 1 오류를 원문 대조, 공집합의 경로연결 약속, 이음의 t = 1/2 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간과 위상동형사상, $\simeq$는 [[topological-space]], [[homeomorphism|위상동형사상]]의 것이고, 연결 부분집합은 [[connected-space|연결공간]]의 것이며, 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이다. 부분집합에는 부분공간 위상을 준다. $\mathbb{R}$에는 보통 위상을, $\mathbb{R} \times \mathbb{R}$에는 보통 위상([[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2))을 주고, 구간의 기호는 [[interval]]의 것이다. 아래에서 $(X, \mathcal{T}_X)$와 $(Y, \mathcal{T}_Y)$는 위상공간이다.

**빼도 연결로 남는 점.** $X$의 점 $x$에 대하여 $X - \{x\}$가 $X$의 연결 부분집합이면 "$x$는 **빼도 $X$가 연결로 남는 점**이다"라 하고, 그런 점 전체의 집합을 이 항목에서 $N_X$로 쓴다. 곧 $N_X = \{x \in X : X - \{x\} \text{는 } X \text{의 연결 부분집합}\}$이다.

1. (한 점을 뺀 공간) $f : X \to Y$가 위상동형사상이고 $x \in X$이면 $f(X - \{x\}) = Y - \{f(x)\}$이고, $f$를 $X - \{x\}$로 제한해 $Y - \{f(x)\}$로의 함수로 본 것은 위상동형사상이다. 따라서 $X - \{x\} \simeq Y - \{f(x)\}$이다. 또 $X - \{x\}$가 $X$의 연결 부분집합인 것은 정확히 $Y - \{f(x)\}$가 $Y$의 연결 부분집합일 때이고, 경로연결 부분집합에 대해서도 같다.
2. (빼도 연결로 남는 점의 대응) $f : X \to Y$가 위상동형사상이면 $f(N_X) = N_Y$이고, $f$를 $N_X$로 제한해 $N_Y$로의 함수로 본 것은 전단사이다. 따라서 $X \simeq Y$이면 $N_X$에서 $N_Y$로의 전단사가 있다. 특히 $N_X = \emptyset$이고 $N_Y \ne \emptyset$이면 $X$와 $Y$는 위상동형이 아니다.
3. (구간의 예)
   - (i) $N_{[0, 1]} = \{0, 1\}$, $N_{[0, 1)} = \{0\}$, $N_{(0, 1)} = \emptyset$, $N_{\mathbb{R}} = \emptyset$이고, $P = \{x \in \mathbb{R} : 0 \le x\}$에 대하여 $N_P = \{0\}$이다.
   - (ii) 따라서 $[0, 1]$, $[0, 1)$, $(0, 1)$의 어느 두 개도 위상동형이 아니다. 또 $\mathbb{R}$은 $[0, 1]$과도, $[0, 1)$과도, $P$와도 위상동형이 아니다.
4. (실수와 평면) $N_{\mathbb{R} \times \mathbb{R}} = \mathbb{R} \times \mathbb{R}$이다. 따라서 $\mathbb{R}$과 $\mathbb{R} \times \mathbb{R}$은 위상동형이 아니다.
:::

:::english
Topological spaces, homeomorphisms and $\simeq$ are as in the entries on topological spaces and homeomorphisms, connected subsets as in the entry on connected spaces, and path-connected subsets as in the entry on path-connected spaces. Subsets carry the subspace topology. $\mathbb{R}$ carries the standard topology, $\mathbb{R} \times \mathbb{R}$ carries the standard topology, and interval notation is as in the entry on intervals. Below, $(X, \mathcal{T}_X)$ and $(Y, \mathcal{T}_Y)$ are topological spaces.

**Points whose removal leaves the space connected.** For a point $x$ of $X$, if $X - \{x\}$ is a connected subset of $X$, we say that "$x$ is a **point whose removal leaves $X$ connected**", and in this entry we write $N_X$ for the set of all such points. That is, $N_X = \{x \in X : X - \{x\} \text{ is a connected subset of } X\}$.

1. (Removing one point) If $f : X \to Y$ is a homeomorphism and $x \in X$, then $f(X - \{x\}) = Y - \{f(x)\}$, and the restriction of $f$ to $X - \{x\}$, viewed as a function into $Y - \{f(x)\}$, is a homeomorphism. Hence $X - \{x\} \simeq Y - \{f(x)\}$. Moreover, $X - \{x\}$ is a connected subset of $X$ exactly when $Y - \{f(x)\}$ is a connected subset of $Y$, and likewise for path-connected subsets.
2. (Correspondence of such points) If $f : X \to Y$ is a homeomorphism, then $f(N_X) = N_Y$, and the restriction of $f$ to $N_X$, viewed as a function into $N_Y$, is a bijection. Hence if $X \simeq Y$, there is a bijection from $N_X$ to $N_Y$. In particular, if $N_X = \emptyset$ and $N_Y \ne \emptyset$, then $X$ and $Y$ are not homeomorphic.
3. (Examples of intervals)
   - (i) $N_{[0, 1]} = \{0, 1\}$, $N_{[0, 1)} = \{0\}$, $N_{(0, 1)} = \emptyset$, $N_{\mathbb{R}} = \emptyset$, and for $P = \{x \in \mathbb{R} : 0 \le x\}$ we have $N_P = \{0\}$.
   - (ii) Hence no two of $[0, 1]$, $[0, 1)$, $(0, 1)$ are homeomorphic. Moreover, $\mathbb{R}$ is homeomorphic neither to $[0, 1]$, nor to $[0, 1)$, nor to $P$.
4. (The line and the plane) $N_{\mathbb{R} \times \mathbb{R}} = \mathbb{R} \times \mathbb{R}$. Hence $\mathbb{R}$ and $\mathbb{R} \times \mathbb{R}$ are not homeomorphic.
:::

## 직관

두 공간이 위상동형이 아님을 보이려면 모든 함수가 위상동형사상이 아님을 보여야 하므로, 함수를 하나씩 따져서는 끝나지 않습니다. 그 대신 위상동형사상이 반드시 보존하는 것을 찾아 두 공간에서 그것이 다름을 보입니다. 연결은 그런 것이지만 $[0, 1]$, $(0, 1)$, $\mathbb{R}$, $\mathbb{R} \times \mathbb{R}$은 모두 연결이어서 연결만으로는 구별되지 않습니다.

그래서 한 점을 빼 봅니다. 위상동형사상은 $x$를 뺀 공간을 $f(x)$를 뺀 공간으로 위상동형하게 옮기므로((1)), "빼도 연결로 남는 점"은 그런 점으로 옮겨집니다((2)). 비유하자면 끈과 고리를 구별할 때 한 군데를 잘라 봅니다. 끈은 끝이 아닌 곳을 자르면 두 토막이 되지만 고리는 어디를 잘라도 한 토막입니다. "자르기"가 한 점을 빼는 것에, "한 토막"이 연결에 맞습니다. 실수의 구간에서 빼도 연결로 남는 점은 구간에 속한 끝점뿐이어서, 끝점의 수가 다른 구간은 위상동형이 아닙니다. 평면은 어느 점을 빼도 연결로 남고 직선은 어느 점을 빼도 끊어지므로 둘은 위상동형이 아닙니다.

## 증명

:::idea
위상동형사상은 부분집합과 그 상 사이의 연결을 보존하고, 전단사이므로 $X - \{x\}$를 $Y - \{f(x)\}$로 옮긴다. 실수의 부분집합에서는 연결을 "사이의 점"으로 판정한다.
:::

:::hint
(1)의 첫 등식은 [[preimage-and-set-operations]]의 (6)의 (iii)에서 나옵니다. 연결에 관한 부분은 [[connected-space]]의 (7)의 둘째 문장입니다.
:::

:::hint
(3)에서 $S - \{x\}$가 연결이 아님을 보이려면 $a < x < b$인 $S$의 두 점 $a$, $b$를 찾으면 됩니다([[connected-subsets-of-reals]]의 (1)).
:::

:::proof
아래에서 "순서 (8)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호이다. 실수의 부분집합 $S$와 $x \in S$에 대하여, [[connected-space]]의 (3)에 의해 $S - \{x\}$가 $S$의 연결 부분집합인 것은 정확히 $\mathbb{R}$의 연결 부분집합일 때이고, 이것은 [[connected-subsets-of-reals]]의 (1)에 의해 $S - \{x\}$가 사이의 점을 모두 가질 때이다. 이것을 아래에서 "판정"이라 부른다.

**(1).** $f$는 전단사이므로 [[preimage-and-set-operations]]의 (6)의 (iii)을 $U = \{x\}$에 쓰면 $f(X - \{x\}) = Y - f(\{x\}) = Y - \{f(x)\}$이다. [[subspace-and-continuity]]의 (5)에 의해 $f$를 $X - \{x\}$로 제한해 $f(X - \{x\})$로의 함수로 본 것은 위상동형사상이다. 연결에 관한 문장은 [[connected-space]]의 (7)의 둘째 문장을 $A = X - \{x\}$에, 경로연결에 관한 문장은 [[continuous-image-of-path-connected]]의 (3)의 둘째 문장을 같은 $A$에 쓴 것이다.

**(2).** $x \in X$이면 (1)에 의해 $x \in N_X$인 것은 정확히 $f(x) \in N_Y$일 때이다. 따라서 $x \in N_X$이면 $f(x) \in N_Y$이므로 $f(N_X) \subseteq N_Y$이다. 거꾸로 $y \in N_Y$이면 $f$가 전사이므로 $f(x) = y$인 $x \in X$가 있고, $f(x) \in N_Y$이므로 $x \in N_X$이며 $y \in f(N_X)$이다. 따라서 $f(N_X) = N_Y$이다. [[adding-or-removing-an-element|함수의 제한]] $f|_{N_X}$의 값은 모두 $N_Y$에 들므로 $N_Y$로의 함수로 볼 수 있고, 방금 본 것에 의해 전사이며, $f$가 단사이므로 단사이다. 마지막 문장: $N_X = \emptyset$이고 $N_Y \ne \emptyset$인데 $X \simeq Y$라면 $\emptyset$에서 $N_Y$로의 전단사가 있어야 한다. 그러나 $y \in N_Y$가 있고 정의역 $\emptyset$에는 $y$로 가는 점이 없으므로 그런 함수는 전사가 아니다.

**(3)의 (i).** 각 집합 $S$와 $x \in S$에 대하여 판정을 쓴다.

- $S = [0, 1]$. $x = 0$이면 $S - \{0\} = (0, 1]$이고, $x = 1$이면 $S - \{1\} = [0, 1)$이다. 둘은 구간이므로 [[connected-subsets-of-reals]]의 (2)에 의해 연결이다. $0 < x < 1$이면 $0$과 $1$이 $S - \{x\}$에 들고 $x$는 들지 않으므로 판정에 의해 연결이 아니다. $[0, 1]$의 점은 $0$, $1$이거나 $0 < x < 1$이므로 $N_{[0, 1]} = \{0, 1\}$이다.
- $S = [0, 1)$. $S - \{0\} = (0, 1)$은 구간이므로 연결이다. $0 < x < 1$이면 순서 (8)에 의해 $x < \tfrac{x + 1}{2} < 1$이므로 $0$과 $\tfrac{x + 1}{2}$이 $S - \{x\}$에 들고 그 사이의 $x$가 들지 않아 연결이 아니다. 따라서 $N_{[0, 1)} = \{0\}$이다.
- $S = (0, 1)$. $x \in S$이면 순서 (8)에 의해 $0 < \tfrac{x}{2} < x < \tfrac{x + 1}{2} < 1$이므로 $\tfrac{x}{2}$와 $\tfrac{x + 1}{2}$이 $S - \{x\}$에 들고 그 사이의 $x$가 들지 않아 연결이 아니다. 따라서 $N_{(0, 1)} = \emptyset$이다.
- $S = \mathbb{R}$. $x - 1 < x < x + 1$(순서 (5)의 (ii)와 (2)의 (ii))이므로 같은 방식으로 $N_{\mathbb{R}} = \emptyset$이다.
- $S = P$. $P - \{0\} = \{x \in \mathbb{R} : 0 < x\}$는 [[interval]]의 (2)에 의해 구간이므로 연결이다. $0 < x$이면 $0$과 $x + 1$이 $P - \{x\}$에 들고 $0 < x < x + 1$이므로 연결이 아니다. 따라서 $N_P = \{0\}$이다.

여기서 $\tfrac{x}{2}$는 $0$과 $x$의 평균이고 $\tfrac{x + 1}{2}$은 $x$와 $1$의 평균이다.

**(3)의 (ii).** (i)에 의해 $N_{(0, 1)} = N_{\mathbb{R}} = \emptyset$이고 $N_{[0, 1]}$, $N_{[0, 1)}$, $N_P$는 공집합이 아니므로, (2)의 마지막 문장에 의해 $(0, 1)$은 $[0, 1]$, $[0, 1)$과 위상동형이 아니고 $\mathbb{R}$은 $[0, 1]$, $[0, 1)$, $P$와 위상동형이 아니다. ([[homeomorphism]]의 (3)의 (ii)에 의해 $\simeq$는 대칭이므로 어느 쪽에서 보아도 같다.) $[0, 1] \simeq [0, 1)$이라면 (2)에 의해 전단사 $g : \{0, 1\} \to \{0\}$가 있어야 하는데, $g(0) = 0 = g(1)$이고 [[real-number-arithmetic]]의 (K4)에 의해 $0 \ne 1$이므로 $g$는 단사가 아니다. 따라서 $[0, 1]$과 $[0, 1)$도 위상동형이 아니다.

**(4).** $p \in \mathbb{R} \times \mathbb{R}$이면 [[product-of-path-connected-spaces]]의 (5)에 의해 $(\mathbb{R} \times \mathbb{R}) - \{p\}$는 경로연결 부분집합이고, [[path-connected-space]]의 (3)에 의해 연결 부분집합이다. 따라서 $p \in N_{\mathbb{R} \times \mathbb{R}}$이고 $N_{\mathbb{R} \times \mathbb{R}} = \mathbb{R} \times \mathbb{R}$이다. 이 집합은 $(0, 0)$을 가지므로 공집합이 아니고, (3)의 (i)에 의해 $N_{\mathbb{R}} = \emptyset$이므로 (2)의 마지막 문장에 의해 $\mathbb{R}$과 $\mathbb{R} \times \mathbb{R}$은 위상동형이 아니다.
:::

## 예시와 반례

:::example[빼도 연결로 남는 점이 없는 두 공간]
열린구간 $(0, 1)$과 $\mathbb{R}$은 (3)의 (i)에 의해 둘 다 $N = \emptyset$이고, 실제로 [[homeomorphism-examples]]의 (3)에 의해 위상동형입니다. 이때 (2)는 아무것도 막지 않습니다. (2)는 위상동형이 아님을 보이는 데만 쓰이고, 위상동형이라는 것은 위상동형사상을 따로 찾아 보입니다.
:::

:::counterexample[빼도 연결로 남는 점이 같아도 위상동형이 아닌 예]
$T = [0, 1] \cup [2, 3]$이라 합시다. $x \in T$이면 $T - \{x\}$는 $[0, 1]$의 점 하나와 $[2, 3]$의 점 하나를 갖습니다. $x \in [0, 1]$이면 $2$와, $x \ne 0$일 때 $0$, $x = 0$일 때 $1$을 쓰고, $x \in [2, 3]$이면 $0$과, $x \ne 3$일 때 $3$, $x = 3$일 때 $2$를 씁니다. 그 두 점 사이의 $\tfrac{3}{2}$은 $T$에 없으므로 [[connected-subsets-of-reals]]의 (1)과 [[connected-space]]의 (3)에 의해 $T - \{x\}$는 연결이 아니고, $N_T = \emptyset = N_{\mathbb{R}}$입니다. 그래도 $T$와 $\mathbb{R}$은 위상동형이 아닙니다. $\mathbb{R}$은 [[connected-subsets-of-reals]]의 (3)에 의해 연결공간이고, $T$는 $1$과 $2$를 가지면서 $\tfrac{3}{2}$을 갖지 않아 연결이 아니므로 [[connected-space]]의 (7)에 의해 위상동형일 수 없습니다. $N_X$와 $N_Y$ 사이에 전단사가 있다는 것은 $X \simeq Y$이기 위한 조건의 하나일 뿐입니다.
:::

## 확인 질문

:::check[한 점 공간 $X = \{p\}$에서 $N_X$는 무엇인가?]
$N_X = \{p\}$입니다. $X - \{p\} = \emptyset$이고 공집합은 [[connected-space]]의 (5)의 (i)에 의해 연결 부분집합이므로 $p \in N_X$입니다. 공집합을 연결로 보는 이 사이트의 약속에서 나오는 것입니다. 그래서 예컨대 한 점 공간과 열린구간 $(0, 1)$은 (2)에 의해 위상동형이 아닙니다($N_{(0, 1)} = \emptyset$).
:::

:::check[$\mathbb{R}$과 $\{x \in \mathbb{R} : 0 < x \le 1\}$은 위상동형인가?]
위상동형이 아닙니다. 이 집합은 반열린구간 $(0, 1]$입니다. $(0, 1] - \{1\} = (0, 1)$은 구간이므로 [[connected-subsets-of-reals]]의 (2)에 의해 연결이고 $1 \in N_{(0, 1]}$입니다. 그래서 $N_{(0, 1]} \ne \emptyset$이고, (3)의 (i)의 $N_{\mathbb{R}} = \emptyset$과 (2)의 마지막 문장에 의해 두 공간은 위상동형이 아닙니다. 둘 다 연결이므로 연결만으로는 구별되지 않습니다.
:::
