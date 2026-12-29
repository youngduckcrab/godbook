---
title: 강볼록과 켤레함수
title_en: Strong Convexity and the Conjugate
aliases: [강볼록과 매끄러움의 쌍대, 켤레함수의 그래디언트가 립시츠인 조건, duality of strong convexity and smoothness, conjugate of a strongly convex function]
kind: theorem
field: optimization
msc: ["90C25", "26B25", "49N15"]
level: undergrad
summary: 닫힌 강볼록 함수의 켤레함수는 공간 전체에서 정의되고 미분가능하며 그 그래디언트는 립시츠이다. 거꾸로 그래디언트가 립시츠인 볼록함수의 켤레함수는 강볼록이다. 두 성질은 켤레를 취할 때 서로 바뀌고 상수는 역수가 된다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-set, convex-function, epigraph-and-closed-convex-function, strongly-convex-function, minimizers-of-closed-convex-functions, functions-with-lipschitz-gradient, first-order-optimality-and-normal-cone, convex-conjugate, fenchel-moreau-theorem, subgradients-and-the-conjugate, convex-functions-are-locally-lipschitz, cauchy-schwarz-inequality, conjugate-examples]
proof: full
sources:
  - ref: chewi-lectures-on-optimization
    loc: "9.2 Duality correspondences, Definition 9.11 다음 문단 p.74, Lemma 9.12 와 증명 pp.74–75, 10 의 연습문제 Exercise 10.2 p.88"
    checked: original
    note: "Lemma 9.12 는 (1)의 앞부분, 곧 강볼록 함수의 켤레의 그래디언트가 립시츠라는 것이다. 출처는 켤레가 모든 점에서 정의되고 미분가능하다는 것을 증명하지 않은 대응 정리들에서 가져온다. 이 항목은 강볼록 함수의 최소점이 정확히 하나라는 것과 켤레함수의 부분기울기로 얻는다. 두 점에서의 강볼록 부등식을 더해 립시츠 상수를 얻는 마지막 부분은 출처와 같은 길이다. p.74 는 함수와 켤레함수가 충분히 매끄러운 경우에 헤세 행렬이 서로 역행렬이라는 것으로 강볼록과 그래디언트의 립시츠가 짝을 이룬다고 설명하고, Lemma 9.12 로 한쪽 방향을 증명한다. (2)–(4)는 반대 방향과 두 방향을 합친 판정이다. Exercise 10.2 는 (1)의 (iii)의 립시츠를 아무 노름과 그 쌍대노름으로 적은 문제이다."
  - ref: bubeck-convex-optimization
    loc: "3.4 Strong convexity p.277"
    checked: original
    note: "강볼록이 평활의 쌍대라는 것을 두 이차 부등식을 견주어 설명하고, 펜셸 쌍대로 정밀하게 할 수 있다고만 적는다. (3)과 (4)가 그 진술이다."
  - ref: khademi-azarshab-duality-zoo
    loc: "Appendix B, Table B2 p.50"
    checked: original
    note: "예시 '구간으로 자른 이차식'은 표의 후버 함수의 행과 같은 짝을 거꾸로 읽은 것이다."
  - ref: habring-convex-optimization
    loc: "5 Proximal gradient methods, Example 5.6 의 (iii) p.48"
    checked: original
    note: "예시 '구간으로 자른 이차식'의 켤레함수는 (5.19)의 후버 함수와 같은 대상이다. 출처는 이것을 절댓값의 모로 포락선으로 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $K \subseteq \mathbb{R}^n$은 공집합이 아닌 [[convex-set|볼록집합]]이고 $f : K \to \mathbb{R}$는 함수이며 $\mu$와 $L$은 양수이다. 볼록은 [[convex-function|볼록함수]], 닫힌 볼록함수는 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]], $\mu$-강볼록은 [[strongly-convex-function|강볼록 함수]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 것이다. "그래디언트가 $L$-립시츠"는 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 것이고, $\operatorname{grad}$는 [[first-order-optimality-and-normal-cone|그래디언트]]이다. $L$이 그런 상수 가운데 가장 작다는 뜻은 없다. $K^{\star}$와 $f^{\star}$는 [[convex-conjugate|켤레함수]]의 것이다. 다음이 성립한다.

1. (강볼록 함수의 켤레함수) $f$가 $\mu$-강볼록인 닫힌 볼록함수라 하자.
   - (i) $K^{\star} = \mathbb{R}^n$이다. 모든 $z \in \mathbb{R}^n$에서, $x$에서의 값이 $f(x) - \langle z, x \rangle$인 함수 $K \to \mathbb{R}$의 최소점이 정확히 하나 있다.
   - (ii) $f^{\star}$는 $\mathbb{R}^n$의 모든 점에서 미분가능하고, $\operatorname{grad} f^{\star}(z)$는 (i)의 최소점이다. 특히 $\operatorname{grad} f^{\star}(z) \in K$이다.
   - (iii) 모든 $z, w \in \mathbb{R}^n$에서 $u = \operatorname{grad} f^{\star}(w) - \operatorname{grad} f^{\star}(z)$로 두면 $\langle w - z, u \rangle \ge \mu\lVert u \rVert^2$이다. 따라서 $f^{\star}$의 그래디언트는 $\tfrac{1}{\mu}$-립시츠이다.
2. (그래디언트가 립시츠인 볼록함수의 켤레함수) $K = \mathbb{R}^n$이고 $f$가 볼록이고 모든 점에서 미분가능하며 $f$의 그래디언트가 $L$-립시츠라 하자. 그러면 $K^{\star} \ne \emptyset$이고 $f^{\star} : K^{\star} \to \mathbb{R}$는 $\tfrac{1}{L}$-강볼록이다. $K^{\star}$는 $\mathbb{R}^n$이 아닐 수 있다.
3. (강볼록을 켤레함수로 판정) $f$가 닫힌 볼록함수이면 다음 둘은 서로 같은 말이다.
   - (가) $f$는 $\mu$-강볼록이다.
   - (나) $K^{\star} = \mathbb{R}^n$이고 $f^{\star}$는 모든 점에서 미분가능하며 $f^{\star}$의 그래디언트는 $\tfrac{1}{\mu}$-립시츠이다.
4. (립시츠를 켤레함수로 판정) $f$가 닫힌 볼록함수이면 다음 둘은 서로 같은 말이다.
   - (가) $K = \mathbb{R}^n$이고 $f$는 모든 점에서 미분가능하며 $f$의 그래디언트는 $L$-립시츠이다.
   - (나) $f^{\star} : K^{\star} \to \mathbb{R}$는 $\tfrac{1}{L}$-강볼록이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. Let $K \subseteq \mathbb{R}^n$ be a nonempty convex set, $f : K \to \mathbb{R}$ a function, and $\mu$ and $L$ positive numbers. Convex functions, closed convex functions, $\mu$-strongly convex functions, minimizers, functions whose gradient is $L$-Lipschitz, and $\operatorname{grad}$ are those defined earlier. It is not implied that $L$ is the smallest such constant. $K^{\star}$ and $f^{\star}$ are those of the entry on conjugates. The following hold.

1. (Conjugate of a strongly convex function) Let $f$ be a closed convex function that is $\mu$-strongly convex.
   - (i) $K^{\star} = \mathbb{R}^n$. For every $z \in \mathbb{R}^n$ the function $K \to \mathbb{R}$ whose value at $x$ is $f(x) - \langle z, x \rangle$ has exactly one minimizer.
   - (ii) $f^{\star}$ is differentiable at every point of $\mathbb{R}^n$, and $\operatorname{grad} f^{\star}(z)$ is the minimizer in (i). In particular $\operatorname{grad} f^{\star}(z) \in K$.
   - (iii) For all $z, w \in \mathbb{R}^n$, with $u = \operatorname{grad} f^{\star}(w) - \operatorname{grad} f^{\star}(z)$, one has $\langle w - z, u \rangle \ge \mu\lVert u \rVert^2$. Hence the gradient of $f^{\star}$ is $\tfrac{1}{\mu}$-Lipschitz.
2. (Conjugate of a convex function with Lipschitz gradient) Let $K = \mathbb{R}^n$ and let $f$ be convex and differentiable at every point, with $L$-Lipschitz gradient. Then $K^{\star} \ne \emptyset$ and $f^{\star} : K^{\star} \to \mathbb{R}$ is $\tfrac{1}{L}$-strongly convex. $K^{\star}$ need not be $\mathbb{R}^n$.
3. (Strong convexity read from the conjugate) If $f$ is a closed convex function, the following two are equivalent.
   - (a) $f$ is $\mu$-strongly convex.
   - (b) $K^{\star} = \mathbb{R}^n$, $f^{\star}$ is differentiable at every point, and the gradient of $f^{\star}$ is $\tfrac{1}{\mu}$-Lipschitz.
4. (The Lipschitz condition read from the conjugate) If $f$ is a closed convex function, the following two are equivalent.
   - (a) $K = \mathbb{R}^n$, $f$ is differentiable at every point, and the gradient of $f$ is $L$-Lipschitz.
   - (b) $f^{\star} : K^{\star} \to \mathbb{R}$ is $\tfrac{1}{L}$-strongly convex.
:::

## 직관

강볼록은 그래프가 어디서나 어느 정도 이상 휘어 있다는 말이고, 그래디언트가 립시츠라는 것은 그래프가 어느 정도 이상 휘지 않는다는 말입니다. 부분기울기의 대응은 $f$에서는 점을 기울기로, $f^{\star}$에서는 기울기를 점으로 보냅니다. $f$가 많이 휘어 있으면 점이 조금만 움직여도 기울기가 많이 변합니다. 거꾸로 읽으면 기울기가 조금 변할 때 점은 조금만 움직입니다. 그래서 $f$의 휨의 아래쪽 한계 $\mu$가 $f^{\star}$의 휨의 위쪽 한계 $\tfrac{1}{\mu}$로 바뀝니다. $\tfrac{\mu}{2}\lVert x \rVert^2$의 켤레함수가 $\tfrac{1}{2\mu}\lVert z \rVert^2$인 것이 가장 단순한 모습입니다.

(1)은 최적화에서 이렇게 쓰입니다. 닫힌 볼록함수가 강볼록이면 일차식을 뺀 함수의 최소점은 하나뿐이고, 일차식의 계수 $z$를 바꾸면 최소점은 $z$가 움직인 거리의 $\tfrac{1}{\mu}$배를 넘지 않게 움직입니다. 풀어야 할 문제의 자료가 조금 흔들려도 답이 크게 흔들리지 않는다는 뜻입니다. 이런 $f$는 꺾인 곳이 있거나 정의역이 좁아도 $f^{\star}$는 어디서나 미분가능합니다.

(2)에서는 $f^{\star}$의 정의역이 좁을 수 있습니다. 상수함수의 그래디언트는 어떤 양수 $L$에 대해서도 $L$-립시츠이고, 켤레함수의 정의역은 한 점입니다. 한 점에서 정의된 함수는 어떤 양수에 대해서도 강볼록이므로 정리와 어긋나지 않습니다.

## 증명

:::idea
(1)은 강볼록 함수에 일차식을 더해도 강볼록이므로 최소점이 하나라는 것에서 시작한다. 켤레함수의 부분기울기가 그 최소점 하나뿐이므로 미분가능하다. (2)는 $f$를 $\tfrac{L}{2}\lVert x \rVert^2$에서 볼록함수를 뺀 것으로 쓰고, 그 볼록함수를 아핀 함수들의 상한으로 바꾼다. (3)과 (4)는 (1), (2)를 $f$와 $f^{\star}$에 번갈아 쓴다.
:::

:::hint
(1)의 (iii)에서는 두 기울기 $z$, $w$의 최소점에서 성장 부등식을 하나씩 쓰고 더한다.
:::

:::hint
(2)에서는 $h(x) = \tfrac{L}{2}\lVert x \rVert^2 - f(x)$가 볼록이다. $h = h^{\star\star}$를 넣으면 $f^{\star}(z)$는 두 변수에 대한 상한이 된다. $x$에 대한 상한을 먼저 계산한다.
:::

:::proof
**(1).** $z \in \mathbb{R}^n$이라 하고 $x$에서의 값이 $f(x) - \langle z, x \rangle$인 함수를 $f_z : K \to \mathbb{R}$로 쓰자. $x$에서의 값이 $-\langle z, x \rangle$인 함수는 볼록이므로 강볼록 함수의 (5)에 의해 $f_z$는 $\mu$-강볼록이고, 닫힌 볼록함수의 (4)의 (i)과 (5)의 (i)에 의해 $\operatorname{epi} f_z$는 닫힌집합이다. 강볼록 함수의 (4)의 (ii)에 의해 $f_z$의 최소점이 정확히 하나 있다. 이것을 $p(z)$로 쓰자. [[subgradients-and-the-conjugate|부분기울기와 켤레함수]]의 (1)에 의해 $z \in K^{\star}$이다. 이것이 (i)이다. $\mathbb{R}^n$의 모든 점은 $K^{\star} = \mathbb{R}^n$의 내부의 점이므로, 부분기울기와 켤레함수의 (5)의 (ii)에 의해 $f^{\star}$는 $z$에서 미분가능하고 $\operatorname{grad} f^{\star}(z) = p(z)$이다. 이것이 (ii)이다.

$z, w \in \mathbb{R}^n$이라 하자. 강볼록 함수의 (4)의 (i)을 $f_z$의 최소점 $p(z)$와 점 $p(w)$, $f_w$의 최소점 $p(w)$와 점 $p(z)$에 쓰면
$$
\begin{aligned}
&f(p(w)) - \langle z, p(w) \rangle \\
&\quad \ge f(p(z)) - \langle z, p(z) \rangle \\
&\qquad + \tfrac{\mu}{2}\lVert u \rVert^2, \\
&f(p(z)) - \langle w, p(z) \rangle \\
&\quad \ge f(p(w)) - \langle w, p(w) \rangle \\
&\qquad + \tfrac{\mu}{2}\lVert u \rVert^2
\end{aligned}
$$
이다. $u = p(w) - p(z)$이다. 두 식을 더하면 $\langle w - z, u \rangle \ge \mu\lVert u \rVert^2$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $\mu\lVert u \rVert^2 \le \lVert w - z \rVert\lVert u \rVert$이므로 $\lVert u \rVert \le \tfrac{1}{\mu}\lVert w - z \rVert$이다.

**(2).** $\mathbb{R}^n$에서 볼록인 함수는 [[convex-functions-are-locally-lipschitz|볼록함수의 국소 립시츠 성질]]에 의해 연속이고, 닫힌 볼록함수의 (4)의 (i)에 의해 닫힌 볼록함수이다. 따라서 $f$는 닫힌 볼록함수이고 $K^{\star} \ne \emptyset$이다(켤레함수의 (6)의 (i)). 또 $h(x) = \tfrac{L}{2}\lVert x \rVert^2 - f(x)$로 정한 $h : \mathbb{R}^n \to \mathbb{R}$는 그래디언트가 립시츠인 함수의 (3)의 (e)에 의해 볼록이므로 닫힌 볼록함수이다. $h$의 켤레함수를 $h^{\star} : H \to \mathbb{R}$로 쓰면 $H \ne \emptyset$이고, [[fenchel-moreau-theorem|펜셸–모로 정리]]의 (2)의 (i)에 의해 모든 $x \in \mathbb{R}^n$에서 $h(x)$는 $\langle w, x \rangle - h^{\star}(w)$($w \in H$)의 상한이다.

$z \in \mathbb{R}^n$과 실수 $\beta$에 대하여 다음 세 조건은 서로 같다.

- (a) 모든 $x$에서 $\langle z, x \rangle - f(x) \le \beta$이다.
- (b) 모든 $x$와 모든 $w \in H$에서 $\langle z + w, x \rangle - \tfrac{L}{2}\lVert x \rVert^2 - h^{\star}(w) \le \beta$이다.
- (c) 모든 $w \in H$에서 $\tfrac{1}{2L}\lVert z + w \rVert^2 - h^{\star}(w) \le \beta$이다.

(a)와 (b)가 같은 것은 $-f(x) = h(x) - \tfrac{L}{2}\lVert x \rVert^2$이고 $h(x)$가 위의 상한이기 때문이다. (b)와 (c)가 같은 것은 [[conjugate-examples|켤레함수의 예]]의 (1)에 의해 $\langle z + w, x \rangle - \tfrac{L}{2}\lVert x \rVert^2$의 $x$에 대한 상한이 $\tfrac{1}{2L}\lVert z + w \rVert^2$이기 때문이다. 따라서 $z \in K^{\star}$이면 $f^{\star}(z)$는 $\tfrac{1}{2L}\lVert z + w \rVert^2 - h^{\star}(w)$($w \in H$)의 상한이다. $\lVert z + w \rVert^2$을 전개하고 $w$가 없는 항을 옮기면, $f^{\star}(z) - \tfrac{1}{2L}\lVert z \rVert^2$은
$$
\tfrac{1}{L}\langle z, w \rangle + \tfrac{1}{2L}\lVert w \rVert^2 - h^{\star}(w)
$$
($w \in H$)의 상한이다. $w$를 정하면 이것은 $z$의 아핀 함수이다. $K^{\star}$는 볼록집합이고(켤레함수의 (2)), $z, z' \in K^{\star}$와 $0 \le t \le 1$에 대하여 $(1 - t)z + tz'$에서의 아핀 함수의 값은 $z$, $z'$에서의 값을 $1 - t$와 $t$로 평균한 것이어서 상한들을 같은 가중치로 평균한 값 이하이다. 따라서 $f^{\star}(z) - \tfrac{1}{2L}\lVert z \rVert^2$은 $K^{\star}$에서 볼록이고, 강볼록 함수의 (1)에 의해 $f^{\star}$는 $\tfrac{1}{L}$-강볼록이다. 상수함수의 $K^{\star}$는 $\{0_{\mathbb{R}^n}\}$이므로(켤레함수의 (7)의 (ii)) $K^{\star}$는 $\mathbb{R}^n$이 아닐 수 있다.

**(3).** (가)에서 (나)가 나오는 것은 (1)이다. (나)가 성립한다고 하자. $f^{\star} : \mathbb{R}^n \to \mathbb{R}$는 볼록이므로(켤레함수의 (2)) (2)를 $f^{\star}$와 $\tfrac{1}{\mu}$에 쓰면 $f^{\star}$의 켤레함수는 $\mu$-강볼록이다. 이것은 펜셸–모로 정리의 (2)의 (i)에 의해 $f$이다.

**(4).** $f^{\star}$는 닫힌 볼록함수이고 그 켤레함수는 $f : K \to \mathbb{R}$이다. (3)을 $f^{\star}$와 $\tfrac{1}{L}$에 쓴 것이 (4)이다.
:::

## 예시와 반례

:::example[구간으로 자른 이차식]
$[-1, 1]$에서 $f(x) = \tfrac{\mu}{2}x^2$이라 합시다. $f$는 $\mu$-강볼록인 닫힌 볼록함수입니다. $zx - f(x)$를 가장 크게 하는 $x \in [-1, 1]$은 $|z| \le \mu$이면 $\tfrac{z}{\mu}$이고, $z > \mu$이면 $1$, $z < -\mu$이면 $-1$입니다. 그래서
$$
f^{\star}(z) = \begin{cases} \tfrac{1}{2\mu}z^2 & |z| \le \mu \\ |z| - \tfrac{\mu}{2} & |z| > \mu \end{cases}
$$
입니다. 가운데는 포물선이고 바깥은 직선인 함수이고, $|z| = \mu$에서 두 식의 미분계수가 같습니다. 미분계수는 $\tfrac{z}{\mu}$를 $[-1, 1]$로 잘라 낸 것이므로 $\tfrac{1}{\mu}$-립시츠입니다. $f^{\star}$는 강볼록이 아닌데, $f$의 정의역이 $\mathbb{R}$이 아니라는 것과 (4)로 맞습니다.
:::

:::counterexample[순볼록만으로는 립시츠가 나오지 않는다]
$\mathbb{R}$에서 $f(x) = \tfrac{1}{4}x^4$은 순볼록이지만 강볼록 함수가 아닙니다. 켤레함수의 예의 (5)의 (iii)에 $r = 4$, $s = \tfrac{4}{3}$을 넣으면 켤레함수는 $\mathbb{R}$에서 $\tfrac{3}{4}|z|^{4/3}$입니다. $f - z x$의 최소점은 늘 하나이고 켤레함수는 어디서나 미분가능합니다. 그러나 $z > 0$에서 미분계수가 $z^{1/3}$이고 $0$에서는 $0$이므로, $z^{1/3} \le cz$가 모든 $z > 0$에서 성립하는 상수 $c$가 없습니다. 최소점이 하나뿐이라는 것과 최소점이 천천히 움직인다는 것은 다른 일입니다.
:::

:::counterexample[에피그래프가 닫힌집합이 아니면 최소점이 없을 수 있다]
$[0, 1]$에서 $f(0) = 1$이고 $0 < x \le 1$이면 $f(x) = \tfrac{1}{2}x^2$이라 합시다. $f(x) - \tfrac{1}{2}x^2$이 볼록이므로 $f$는 $1$-강볼록이지만 닫힌 볼록함수가 아닙니다. $z = 0$이면 $f(x)$의 값의 하한은 $0$이고 값이 $0$인 점은 없어서 (1)의 (i)이 성립하지 않습니다. 켤레함수는 $[0, 1]$에서 $\tfrac{1}{2}x^2$인 함수의 켤레함수와 같아서 $0$에서 미분가능하고 미분계수는 $0$이지만, $0$은 $f$의 최소점이 아닙니다.
:::

## 확인 질문

:::check[한 점에서 정의된 함수]
$K = \{p\}$이면 $f$는 어떤 $\mu$에 대하여 $\mu$-강볼록입니까? (1)의 (iii)과 맞습니까?

---

모든 양수 $\mu$에 대하여 그렇습니다. 정의의 부등식에서 $x = y = p$뿐이기 때문입니다. $f^{\star}(z) = \langle z, p \rangle - f(p)$의 그래디언트는 늘 $p$이므로 모든 양수 $\mu$에서 $\tfrac{1}{\mu}$-립시츠이고, (1)의 (iii)과 맞습니다.
:::

:::check[상수를 키우기]
$f$의 그래디언트가 $L$-립시츠이고 $L' > L$이면 $f$의 그래디언트는 $L'$-립시츠이기도 합니다. (2)에서 두 상수는 $f^{\star}$에 대하여 무엇을 말합니까?

---

$f^{\star}$가 $\tfrac{1}{L}$-강볼록이라는 것과 $\tfrac{1}{L'}$-강볼록이라는 것입니다. $\tfrac{1}{L'} < \tfrac{1}{L}$이므로 뒤의 것은 앞의 것에서 나오는 약한 말입니다(강볼록 함수의 (1)). $L$을 작게 잡을수록 많은 것을 알게 됩니다.
:::
