---
title: 시에르핀스키 삼각형
title_en: The Sierpiński Triangle
aliases: [시에르핀스키 삼각형, 시에르핀스키 개스킷, Sierpinski triangle, Sierpinski gasket]
kind: proposition
field: measure-theory
msc: ["28A80"]
level: undergrad
summary: 삼각형의 세 꼭짓점을 향해 절반으로 줄이는 세 닮음사상의 끌개가 시에르핀스키 삼각형이다. 넓이가 0이지만 세 변을 모두 포함하는 연결집합이고, 두 조각은 한 점에서만 만난다. 어떤 점이 드는지는 무게중심좌표의 2진법 숫자로 판정한다.
requires: [linear-independence, barycentric-coordinates-of-a-triangle, similarity-of-rn, iterated-function-system, jordan-measurable-set, strongly-separated-attractors, injective-iff-surjective-equal-dimension, heine-borel-in-rn, continuous-image-of-compact, attractor-of-an-iterated-function-system, digit-sets-as-attractors, volume-under-linear-map, set-of-content-zero, jordan-measurable-set-operations, geometric-sequence-limit, address-map, convex-set, continuous-image-of-connected, union-of-connected-sets, completeness-of-hausdorff-distance]
proof: full
sources:
  - ref: semmes-hausdorff-measure
    loc: "43절의 마지막 문단 (p.39)"
    checked: original
    note: "43절은 시에르핀스키 개스킷과 양탄자를, 길이가 유한하고 상수가 아닌 연속 경로를 많이 가진 프랙털 집합의 예로 든다. 이 항목의 (4)는 그런 경로의 예인 세 변이 집합에 포함된다는 것을 증명한다. 정의와 증명은 이 사이트의 도구로 썼다."
  - ref: shmerkin-projections-of-fractals
    loc: "2절 (p.2), 5.2절 (p.10)"
    checked: original
    note: "2절의 자기닮음 집합의 정의를 쓴다. 5.2절의 일차원 시에르핀스키 개스킷은 닮음비가 1/3 이고 조각이 서로 만나지 않는 다른 집합이다. 이 항목의 집합은 닮음비가 1/2 이고 조각이 한 점씩 만난다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-30
---

:::statement
$v_1, v_2, v_3$은 한 직선 위에 있지 않은 $\mathbb{R}^2$의 점, 곧 $v_2 - v_1$, $v_3 - v_1$이 [[linear-independence|일차독립]]인 점이다. 그러면 모든 $y \in \mathbb{R}^2$에 대하여 $\lambda_1 + \lambda_2 + \lambda_3 = 1$이고 $y = \lambda_1 v_1 + \lambda_2 v_2 + \lambda_3 v_3$인 실수의 세쌍 $(\lambda_1, \lambda_2, \lambda_3)$이 정확히 하나 있다. 이 세쌍을 $y$의 무게중심좌표라 하고 $\lambda_i(y)$로 쓴다. $\mathbb{R}^2$와 $\mathbb{C}$를 같은 평면으로 볼 때 이것은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]와 같다. 세 좌표가 모두 $0$ 이상인 점 전체의 집합을 $\Delta$로 쓴다.

**시에르핀스키 삼각형.** $S = \{1, 2, 3\}$이라 하고 $i \in S$마다
$$
f_i(y) = \frac{y + v_i}{2}
$$
로 정하자. $f_i$는 닮음비가 $\frac12$인 [[similarity-of-rn|닮음사상]]이다. 이 셋의 자기닮음 집합 $K$를 꼭짓점이 $v_1$, $v_2$, $v_3$인 **시에르핀스키 삼각형**(Sierpiński triangle)이라 한다. $\operatorname{Hut}_{\mathbf{f}}$와 $f_u$는 [[iterated-function-system|축소사상계와 허친슨 연산자]]의 것이다.

1. (단계) $\Delta$는 콤팩트이고 $\operatorname{Hut}_{\mathbf{f}}(\Delta) \subseteq \Delta$이며
   $$
   \begin{gathered}
   \operatorname{Hut}_{\mathbf{f}}^n(\Delta) = \bigcup_{u \in S^n} f_u(\Delta), \\
   K = \bigcap_{n=0}^{\infty} \operatorname{Hut}_{\mathbf{f}}^n(\Delta)
   \end{gathered}
   $$
   이다. 길이 $n$인 낱말 $u$에 대하여 $u_k = i$인 $k$에서의 $2^{-k}$를 모두 더한 수를 $a_i(u)$라 하면, $f_u(\Delta)$는 모든 $i$에서 $\lambda_i(y) \ge a_i(u)$인 점 $y$ 전체의 집합이다. $u, v \in S^n$이 서로 다르면 $f_u(\Delta)$와 $f_v(\Delta)$는 많아야 한 점에서 만난다.
2. (넓이) $\Delta$는 [[jordan-measurable-set|조르당 가측]]이고
   $$
   \operatorname{vol}\bigl(\operatorname{Hut}_{\mathbf{f}}^n(\Delta)\bigr) = \left(\frac34\right)^n \operatorname{vol}(\Delta)
   $$
   이다. $K$는 부피가 $0$이다.
3. (조각의 교집합) $i \ne j$이면 $f_i(K) \cap f_j(K) = \left\{\dfrac{v_i + v_j}{2}\right\}$이다.
4. (변과 연결) $K$는 $v_i$와 $v_j$를 잇는 선분 셋을 모두 포함하고, $K$는 연결이다.
5. (숫자로 하는 판정) $y \in K$인 것은 정확히, 항이 $0$이나 $1$인 세 수열 $(a_k)$, $(b_k)$, $(c_k)$가 있어 모든 $k$에서 $a_k + b_k + c_k = 1$이고
   $$
   \begin{aligned}
   \lambda_1(y) &= \sum_{k=1}^{\infty} a_k 2^{-k}, \\
   \lambda_2(y) &= \sum_{k=1}^{\infty} b_k 2^{-k}, \\
   \lambda_3(y) &= \sum_{k=1}^{\infty} c_k 2^{-k}
   \end{aligned}
   $$
   일 때이다.
:::

:::english
$v_1, v_2, v_3$ are points of $\mathbb{R}^2$ not on one line, that is, $v_2 - v_1$ and $v_3 - v_1$ are linearly independent. Then for every $y \in \mathbb{R}^2$ there is exactly one triple $(\lambda_1, \lambda_2, \lambda_3)$ of real numbers with $\lambda_1 + \lambda_2 + \lambda_3 = 1$ and $y = \lambda_1 v_1 + \lambda_2 v_2 + \lambda_3 v_3$. It is called the triple of barycentric coordinates of $y$ and written $\lambda_i(y)$. When $\mathbb{R}^2$ and $\mathbb{C}$ are regarded as the same plane, these are the barycentric coordinates of a triangle. $\Delta$ denotes the set of all points whose three coordinates are nonnegative.

**Sierpiński triangle.** Let $S = \{1, 2, 3\}$ and, for $i \in S$,
$$
f_i(y) = \frac{y + v_i}{2}.
$$
Each $f_i$ is a similarity with ratio $\frac12$. The self-similar set $K$ of these three maps is called the **Sierpiński triangle** with vertices $v_1$, $v_2$, $v_3$. $\operatorname{Hut}_{\mathbf{f}}$ and $f_u$ are as in the entry on iterated function systems.

1. (Stages) $\Delta$ is compact, $\operatorname{Hut}_{\mathbf{f}}(\Delta) \subseteq \Delta$, and
   $$
   \begin{gathered}
   \operatorname{Hut}_{\mathbf{f}}^n(\Delta) = \bigcup_{u \in S^n} f_u(\Delta), \\
   K = \bigcap_{n=0}^{\infty} \operatorname{Hut}_{\mathbf{f}}^n(\Delta).
   \end{gathered}
   $$
   For a word $u$ of length $n$ let $a_i(u)$ be the sum of $2^{-k}$ over all $k$ with $u_k = i$. Then $f_u(\Delta)$ is the set of all points $y$ with $\lambda_i(y) \ge a_i(u)$ for every $i$. If $u, v \in S^n$ are distinct, $f_u(\Delta)$ and $f_v(\Delta)$ meet in at most one point.
2. (Area) $\Delta$ is Jordan measurable and
   $$
   \operatorname{vol}\bigl(\operatorname{Hut}_{\mathbf{f}}^n(\Delta)\bigr) = \left(\frac34\right)^n \operatorname{vol}(\Delta).
   $$
   $K$ has content zero.
3. (Intersections of pieces) If $i \ne j$, then $f_i(K) \cap f_j(K) = \left\{\dfrac{v_i + v_j}{2}\right\}$.
4. (Sides and connectedness) $K$ contains the three segments joining $v_i$ and $v_j$, and $K$ is connected.
5. (Test by digits) $y \in K$ if and only if there are three sequences $(a_k)$, $(b_k)$, $(c_k)$ with terms $0$ or $1$ such that $a_k + b_k + c_k = 1$ for every $k$ and
   $$
   \begin{aligned}
   \lambda_1(y) &= \sum_{k=1}^{\infty} a_k 2^{-k}, \\
   \lambda_2(y) &= \sum_{k=1}^{\infty} b_k 2^{-k}, \\
   \lambda_3(y) &= \sum_{k=1}^{\infty} c_k 2^{-k}.
   \end{aligned}
   $$
:::

## 직관

삼각형의 세 변의 중점을 이으면 작은 삼각형 넷이 생깁니다. 가운데 것을 버리고 구석의 셋만 남긴 다음, 남은 삼각형마다 같은 일을 되풀이합니다. 단계마다 넓이는 $\frac34$배로 줄어들어 $0$으로 가지만, 한 번 생긴 변은 끝까지 지워지지 않습니다. 버리는 것은 가운데 삼각형의 안쪽뿐이기 때문입니다.

무게중심좌표로 보면 이 일은 숫자 놀이가 됩니다. $f_i$는 세 좌표를 모두 절반으로 줄이고 $i$번째 좌표에만 $\frac12$을 더합니다. 2진법으로 쓰면 세 좌표의 숫자 열 앞에 숫자를 하나씩 끼워 넣는데, $i$번째 좌표에는 $1$을, 나머지 둘에는 $0$을 끼웁니다. 그래서 $K$의 점은 자리마다 세 좌표 가운데 정확히 하나가 숫자 $1$을 갖는 점입니다.

두 조각이 꼭짓점 하나에서 만나므로 끌개는 [[strongly-separated-attractors|강한 분리]]를 만족하지 않습니다. 그 만나는 점들이 조각들을 이어 주어 전체가 연결집합이 됩니다.

:::figure{name="sierpinski-triangle" alt="위에는 단계 0부터 3까지의 삼각형이 있고, 단계마다 남은 삼각형의 가운데가 빠진다. 아래에는 단계 6의 그림이 꼭짓점 v1, v2, v3 쪽의 세 조각으로 나뉘어 서로 다른 색으로 칠해져 있다."}
위는 정삼각형 $\Delta$에서 시작한 $\operatorname{Hut}_{\mathbf{f}}^n(\Delta)$입니다. 아래의 큰 그림은 $n = 6$인 단계로 $K$를 어림한 것이고, 세 조각 $f_1(K)$, $f_2(K)$, $f_3(K)$의 자리를 색으로 나누었습니다. 두 조각은 변의 중점 하나에서만 만납니다.
:::

## 증명

:::idea
모든 것을 무게중심좌표로 옮겨 센다. 단계 $n$의 삼각형은 세 좌표의 아래쪽 경계로 정해지고, 그 경계의 합이 $1$에 $2^{-n}$만큼 모자란다. 그래서 서로 다른 두 삼각형이 함께 가질 수 있는 여유가 없다. 연결은 연결인 콤팩트 집합의 감소열의 교집합에서 나온다.
:::

:::hint
$f_i(y)$의 무게중심좌표를 $y$의 무게중심좌표로 써 보라.
:::

:::hint
변 위의 점은 좌표 하나가 $0$이다. 나머지 두 좌표 $t$와 $1 - t$의 2진법 숫자는 어떤 관계인가?
:::

:::proof
**무게중심좌표.** $e_1$을 $v_2 - v_1$로, $e_2$를 $v_3 - v_1$로 보내는 선형사상을 $A : \mathbb{R}^2 \to \mathbb{R}^2$라 하자. 두 벡터가 일차독립이므로 $A$는 단사이고, [[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]이므로 전단사이다. $\lambda_1 = 1 - \lambda_2 - \lambda_3$이면 $\lambda_1 v_1 + \lambda_2 v_2 + \lambda_3 v_3 = v_1 + A(\lambda_2, \lambda_3)$이므로 세쌍은 정확히 하나 있다. $\theta(s, t) = v_1 + A(s, t)$로 두면 $\Delta = \theta(\Delta_0)$이고, 여기서 $\Delta_0$은 $s \ge 0$, $t \ge 0$, $s + t \le 1$인 점 $(s, t)$ 전체의 집합이다.

$y$의 좌표가 $\lambda_1, \lambda_2, \lambda_3$이면 $f_i(y)$의 좌표는 이들의 절반에 $i$번째만 $\frac12$을 더한 것이다. 길이 $n$인 낱말 $u$에 대하여 같은 계산을 되풀이하면
$$
\lambda_i(f_u(y)) = 2^{-n} \lambda_i(y) + a_i(u)
$$
이다. 또 $a_1(u) + a_2(u) + a_3(u)$는 $1$부터 $n$까지의 $k$에 대한 $2^{-k}$의 합이므로 $1 - 2^{-n}$이다.

**1의 증명.** $A$는 $\lVert A(s, t) \rVert \le |s| \lVert v_2 - v_1 \rVert + |t| \lVert v_3 - v_1 \rVert$를 만족하므로 립시츠 사상이고 $\theta$는 연속이다. $\Delta_0$은 닫힌집합이고 유계이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이고, 그 연속 상 $\Delta$도 [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 콤팩트이다. $y \in \Delta$이면 $f_i(y)$의 좌표도 $0$ 이상이므로 $\operatorname{Hut}_{\mathbf{f}}(\Delta) \subseteq \Delta$이다. 첫째 식은 [[iterated-function-system]]의 (2), 둘째 식은 [[attractor-of-an-iterated-function-system]]의 (4)이다.

$z = f_u(y)$이면 $\lambda_i(y) = 2^n (\lambda_i(z) - a_i(u))$이므로 $z \in f_u(\Delta)$인 것은 정확히 모든 $i$에서 $\lambda_i(z) \ge a_i(u)$일 때이다.

$u, v \in S^n$이 서로 다르다고 하자. $u_k \ne v_k$인 $k$를 하나 잡고 $i = u_k$라 하면, $a_i(u)$와 $a_i(v)$를 2진법으로 쓴 숫자 열은 $k$번째 자리에서 다르다. 두 열 뒤에 $0$을 끝없이 붙이고 [[digit-sets-as-attractors|자릿수로 정한 집합]]의 (5)를 $b = 2$로 쓰면, 등호 조건이 성립하지 않으므로 $a_i(u) \ne a_i(v)$이다. 세 수 $a_1, a_2, a_3$의 합은 $u$와 $v$에서 같으므로 $a_j(v) > a_j(u)$인 $j$가 있고, 두 수가 $2^{-n}$의 정수배이므로 $a_j(v) \ge a_j(u) + 2^{-n}$이다. $m_i$를 $a_i(u)$와 $a_i(v)$ 가운데 작지 않은 것이라 하면
$$
\begin{aligned}
m_1 + m_2 + m_3 &\ge (1 - 2^{-n}) + 2^{-n} \\
&= 1
\end{aligned}
$$
이다. $z \in f_u(\Delta) \cap f_v(\Delta)$이면 모든 $i$에서 $\lambda_i(z) \ge m_i$이고 $\lambda_i(z)$의 합이 $1$이므로 $\lambda_i(z) = m_i$여야 한다. 이런 $z$는 많아야 하나이다.

**2의 증명.** $s > 0$, $t > 0$, $s + t < 1$인 점은 $\Delta_0$의 내부에 있고 $\Delta_0$은 닫힌집합이므로, $\Delta_0$의 경계는 $(0, 0)$, $(1, 0)$, $(0, 1)$을 잇는 세 선분의 합집합에 포함된다. 좌표축 위의 두 선분은 퇴화 닫힌 상자이므로 부피가 $0$이다. 나머지 선분은 퇴화 닫힌 상자 $\{(s, 0) : 0 \le s \le 1\}$을 $(s, t)$를 $(s, 1 - s)$로 보내는 아핀 사상으로 옮긴 것이므로 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (4)에 의해 부피가 $0$이다. 따라서 [[set-of-content-zero]]의 (1), (2)와 [[jordan-measurable-set]]의 (5)에 의해 $\Delta_0$은 조르당 가측이고, 같은 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (4)에 의해 $\Delta = \theta(\Delta_0)$도 조르당 가측이다.

$f_u$는 [[similarity-of-rn]]의 (5)에 의해 닮음비가 $2^{-n}$인 닮음사상이므로 같은 항목의 (3)에 의해 $\operatorname{vol}(f_u(\Delta)) = 4^{-n} \operatorname{vol}(\Delta)$이다. (1)에 의해 서로 다른 두 낱말의 삼각형은 많아야 한 점에서 만나고, 유한집합은 부피가 $0$이다. $S^n$의 원소는 $3^n$개이므로 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)에 의해 $\operatorname{Hut}_{\mathbf{f}}^n(\Delta)$의 부피는 $3^n 4^{-n} \operatorname{vol}(\Delta)$이다.

$\varepsilon > 0$이라 하자. [[geometric-sequence-limit]]의 (1)에 의해 이 부피가 $\varepsilon$보다 작은 $n$이 있다. 조르당 가측 집합 $E = \operatorname{Hut}_{\mathbf{f}}^n(\Delta)$를 포함하는 비퇴화 닫힌 상자 $R$를 잡으면 $\int_R \chi_E = \operatorname{vol}(E) < \varepsilon$이므로, 지시함수 $\chi_E$의 위 다르부 합이 $\varepsilon$보다 작은 $R$의 분할이 있다. [[jordan-measurable-set]]의 (2)에 의해 이 합은 $E$와 만나는 작은 상자들의 부피의 합이고, 그 상자들은 $E$를, 따라서 $K$를 덮는다. 그러므로 $K$는 부피가 $0$이다.

**5의 증명.** $x \in S^{\mathbb{N}}$이고 $p = \operatorname{adr}(x)$라 하자. $f_{x_1 \cdots x_n}(v_1)$의 $i$번째 좌표는 위의 식에 의해 $a_i(x_1 \cdots x_n)$과의 차이가 $2^{-n}$ 이하이다. $i$마다 $x_k = i$이면 $1$, 아니면 $0$인 수열을 $(d_{i,k})$라 하면 $a_i(x_1 \cdots x_n)$은 급수 $\sum_{k=1}^{\infty} d_{i,k} 2^{-k}$의 $n$번째 부분합이다. 그 합을 $\mu_i$라 하면 $\mu_1 + \mu_2 + \mu_3 = \sum_{k=1}^{\infty} 2^{-k} = 1$이고, $f_{x_1 \cdots x_n}(v_1)$은 $\mu_1 v_1 + \mu_2 v_2 + \mu_3 v_3$으로 수렴한다. [[address-map]]의 (1)에 의해 이 극한은 $p$이므로 $\lambda_i(p) = \mu_i$이고, 세 수열 $(d_{1,k})$, $(d_{2,k})$, $(d_{3,k})$는 (5)의 조건을 만족한다. $K$의 점은 모두 이런 $p$이다.

거꾸로 (5)의 세 수열이 있으면 $k$마다 $a_k$, $b_k$, $c_k$ 가운데 $1$인 것이 정확히 하나이므로, 그것이 몇 번째인지를 $x_k$로 둔다. 위의 계산에 의해 $\operatorname{adr}(x)$의 좌표는 $y$의 좌표와 같으므로 $y = \operatorname{adr}(x) \in K$이다.

**3의 증명.** 길이 $1$인 낱말에 (1)을 쓰면 $f_i(\Delta) \cap f_j(\Delta)$의 점은 $\lambda_i \ge \frac12$, $\lambda_j \ge \frac12$이고 나머지 좌표가 $0$ 이상이므로 $\frac{v_i + v_j}{2}$뿐이다. $f_i$의 고정점은 $v_i$이므로 [[attractor-of-an-iterated-function-system]]의 (6)에 의해 $v_1, v_2, v_3 \in K$이고, $\frac{v_i + v_j}{2} = f_i(v_j) = f_j(v_i)$는 두 조각에 모두 든다. $K \subseteq \Delta$이므로 결론을 얻는다.

**4의 증명.** $v_i$와 $v_j$를 잇는 선분의 점은 $0 \le t \le 1$인 $t$로 $(1 - t) v_i + t v_j$로 쓰인다. [[digit-sets-as-attractors|자릿수로 정한 집합]]의 (2)를 $b = 2$로 쓰면 $t = \sum_{k=1}^{\infty} d_k 2^{-k}$이고 $d_k \in \{0, 1\}$인 수열이 있다. $\sum_{k=1}^{\infty} (1 - d_k) 2^{-k} = 1 - t$이므로 $j$번째 좌표에 $(d_k)$, $i$번째 좌표에 $(1 - d_k)$, 나머지 좌표에 모든 항이 $0$인 수열을 주면 (5)에 의해 이 점은 $K$에 속한다.

이제 $\operatorname{Hut}_{\mathbf{f}}^n(\Delta)$가 $v_1$, $v_2$, $v_3$을 원소로 갖는 연결집합임을 귀납법으로 보인다. $\Delta$는 볼록집합 $\Delta_0$의 아핀 사상에 의한 상이므로 볼록이고 [[convex-set|볼록집합]]의 (5)에 의해 연결이다. $B$가 $v_1$, $v_2$, $v_3$을 원소로 갖는 연결집합이면 $f_1(B)$, $f_2(B)$, $f_3(B)$는 [[continuous-image-of-connected|연결집합의 연속 상]]의 (2)에 의해 연결이고, $\frac{v_i + v_j}{2} \in f_i(B) \cap f_j(B)$이다. [[union-of-connected-sets|연결집합의 합집합]]의 (2)를 두 번 쓰면 $\operatorname{Hut}_{\mathbf{f}}(B)$는 연결이고, $v_i = f_i(v_i)$이므로 세 꼭짓점을 원소로 갖는다. 따라서 $(\operatorname{Hut}_{\mathbf{f}}^n(\Delta))$는 공집합이 아닌 연결 콤팩트 집합의 감소열이고, [[completeness-of-hausdorff-distance|하우스도르프 거리의 완비성]]의 (4)에 의해 그 교집합 $K$는 연결이다.
:::

## 예시와 반례

:::example[무게중심은 빠진다]
무게중심좌표가 $\left(\frac13, \frac13, \frac13\right)$인 점을 봅시다. $\frac13$을 2진법으로 쓴 숫자 열은 $0, 1, 0, 1, \dots$이고, [[digit-sets-as-attractors|자릿수로 정한 집합]]의 (5)에 의해 다른 방법은 없습니다. 첫째 자리의 세 숫자가 모두 $0$이라 합이 $1$이 아니므로 이 점은 $K$에 없습니다. 첫 단계에서 버리는 가운데 삼각형의 안쪽에 있는 점입니다.
:::

:::example[세 변 위에 있지 않은 점]
좌표가 $\left(\frac47, \frac27, \frac17\right)$인 점은 $K$에 속합니다. 세 수의 2진법 숫자 열은 차례로 $1, 0, 0$과 $0, 1, 0$과 $0, 0, 1$을 되풀이한 것이라 자리마다 정확히 하나가 $1$입니다. 이 점의 주소는 $1, 2, 3$을 되풀이한 열이고, 세 변 가운데 어느 것 위에도 있지 않습니다. 좌표가 모두 $0$이 아니기 때문입니다.
:::

:::counterexample[주소가 둘인 점]
주소와 점이 하나씩 짝지어지지는 않습니다. $\frac{v_1 + v_2}{2}$의 주소는 $1, 2, 2, 2, \dots$와 $2, 1, 1, 1, \dots$입니다. 숫자로 보면 $\frac12$이 $0.1000\cdots$과 $0.0111\cdots$ 두 가지로 쓰이기 때문입니다. 판정에서는 세 좌표를 쓰는 방법 가운데 조건에 맞는 것이 하나라도 있으면 됩니다.
:::

## 확인 질문

:::check[좌표가 (1/2, 1/4, 1/4)인 점]
무게중심좌표가 $\left(\frac12, \frac14, \frac14\right)$인 점은 $K$에 속할까요?

---

속합니다. $\frac12 = 0.1000\cdots$으로 쓰면 둘째 자리의 숫자는 $0$이고, $\frac14$ 둘은 $0.01000\cdots$과 $0.00111\cdots$로 쓸 수 있습니다. 첫째 자리는 $1, 0, 0$, 둘째 자리는 $0, 1, 0$, 셋째 자리부터는 $0, 0, 1$이라 조건에 맞습니다. 이 점은 $f_1(\Delta)$에서 버리지 않은 두 조각이 만나는 점입니다.
:::

:::check[둘레의 길이의 합]
$n$단계의 작은 삼각형 $3^n$개의 둘레의 길이를 모두 더하면 $n$이 커질 때 어떻게 될까요?

---

작은 삼각형 하나의 둘레는 $\Delta$의 둘레의 $2^{-n}$배이므로 합은 $\left(\frac32\right)^n$배이고 끝없이 커집니다. 넓이는 $0$으로 가고 변의 길이의 합은 끝없이 커지므로, $K$는 넓이로 재기에는 너무 작고 길이로 재기에는 너무 큰 집합처럼 보입니다.
:::
