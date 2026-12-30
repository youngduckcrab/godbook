---
title: 격자의 가장 짧은 벡터의 한계
title_en: Minkowski's Bound for the Shortest Lattice Vector
aliases: [민코프스키의 첫째 정리, 최단 벡터의 한계, 첫째 연속 최소의 한계, Minkowski's first theorem, bound on the first successive minimum]
kind: corollary
field: convex-geometry
msc: ["11H06", "11H50"]
level: undergrad
summary: "대칭 볼록체 K 와 격자에서 첫째 연속 최소의 n 제곱과 K 의 부피의 곱은 여부피의 2ⁿ 배를 넘지 않는다. K 가 공이면 가장 짧은 벡터의 길이가 여부피의 n 제곱근의 √n 배 이하라는 어림을 얻는다. 민코프스키 볼록체 정리를 연속 최소의 말로 옮긴 것이다."
proof: full
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, nth-root, real-function-space, closed-box-in-rn, jordan-measurable-set, jordan-measurable-set-operations, volume-of-the-n-ball, convex-set, interior-and-closure, lattice-in-rn, lattice-examples, minkowski-convex-body-theorem, successive-minima]
sources:
  - ref: henk-successive-minima-and-lattice-points
    loc: "1절, Theorem 1.2 와 그 뒤의 문장 (p.2)"
    checked: original
    note: "(1)과 같은 진술이다. 출처는 원래의 책을 가리키고 증명을 적지 않으며, 부피가 2^d det Λ 이상이면 0 이 아닌 격자의 점이 있다는 정리가 여기에서 나온다는 것을 적는다. 이 항목은 거꾸로 볼록체 정리에서 (1)을 끌어낸다. Theorem 1.3 뒤의 문장은 ℤ^d 와 좌표축에 평행한 상자에서 둘째 정리의 등호가 성립한다고 적는데, 정육면체를 잡으면 예시 '$1$차원과 정육면체에서의 등호'의 뒷부분이 된다."
  - ref: peikert-lattices-in-cryptography
    loc: "Lecture 1, Corollary [Minkowski's First Theorem] 과 그 증명과 뒤의 문단, lec01 - Introduction.tex:329–348"
    checked: original
    note: "공의 경우의 마지막 부등식 λ₁ ≤ √n det(L)^{1/n} 을 여부피가 1 인 격자로 줄인 뒤, 반지름 √n 인 공이 정육면체 [−1, 1]ⁿ 을 품는다는 것으로 증명한다. 뒤의 문단에서 공의 부피를 더 정확히 쓰면 상수가 좋아진다는 것과, 여부피가 1 인데 λ₁ 이 2^{−100} 인 평면의 격자를 적는다. 이 항목의 반례 '여부피가 $1$이고 아주 짧은 벡터를 가진 격자'가 같은 꼴이다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "4장 연습문제 6(a), chapter04-dual-fourier.tex:945–949"
    checked: original
    note: "공의 경우의 첫째 부등식 λ₁ ≤ 2(det Λ/V_d)^{1/d} 를 보이는 문제이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathfrak{L}$은 [[lattice-in-rn|ℝⁿ 의 격자]]이며 $K \subseteq \mathbb{R}^n$은 대칭 볼록체이다. 대칭 볼록체와 연속 최소 $\lambda_1(K, \mathfrak{L})$, $\lambda_1(\mathfrak{L})$은 [[successive-minima|연속 최소]], 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], 단위공의 부피 $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]], $n$제곱근은 [[nth-root|n제곱근]]의 것이다.

1. (대칭 볼록체) $\lambda_1(K, \mathfrak{L})^n \operatorname{vol}(K) \le 2^n \operatorname{covol}(\mathfrak{L})$이다.
2. (가장 짧은 벡터) $\mathfrak{L}$의 가장 짧은 벡터의 노름 $\lambda_1(\mathfrak{L})$은
   $$
   \begin{aligned}
   \lambda_1(\mathfrak{L}) &\le 2\sqrt[n]{\frac{\operatorname{covol}(\mathfrak{L})}{\kappa_n}} \\
   &\le \sqrt{n}\,\sqrt[n]{\operatorname{covol}(\mathfrak{L})}
   \end{aligned}
   $$
   을 만족한다.
3. (성분의 크기) 모든 $k \in \{1, \dots, n\}$에서 $|x_k| \le \sqrt[n]{\operatorname{covol}(\mathfrak{L})}$인 $0$이 아닌 $x \in \mathfrak{L}$이 있다.
:::

:::english
$n$ is a natural number, $\mathfrak{L}$ is a lattice in $\mathbb{R}^n$ and $K \subseteq \mathbb{R}^n$ is a symmetric convex body. Symmetric convex bodies, the successive minima $\lambda_1(K, \mathfrak{L})$ and $\lambda_1(\mathfrak{L})$, $\operatorname{vol}$, the volume $\kappa_n$ of the unit ball and $n$th roots are as in the corresponding entries.

1. (Symmetric convex bodies) $\lambda_1(K, \mathfrak{L})^n \operatorname{vol}(K) \le 2^n \operatorname{covol}(\mathfrak{L})$.
2. (Shortest vectors) The norm $\lambda_1(\mathfrak{L})$ of a shortest vector of $\mathfrak{L}$ satisfies
   $$
   \begin{aligned}
   \lambda_1(\mathfrak{L}) &\le 2\sqrt[n]{\frac{\operatorname{covol}(\mathfrak{L})}{\kappa_n}} \\
   &\le \sqrt{n}\,\sqrt[n]{\operatorname{covol}(\mathfrak{L})}.
   \end{aligned}
   $$
3. (Size of the coordinates) There is a nonzero $x \in \mathfrak{L}$ with $|x_k| \le \sqrt[n]{\operatorname{covol}(\mathfrak{L})}$ for every $k \in \{1, \dots, n\}$.
:::

## 직관

$K$를 $\lambda_1$배로 키우기 직전까지 풍선 안의 격자점은 원점뿐입니다. [[minkowski-convex-body-theorem|민코프스키 볼록체 정리]]에 의하면 그런 풍선의 부피는 여부피의 $2^n$배를 넘을 수 없습니다. $\lambda_1$배로 키운 풍선의 부피가 $\lambda_1^n \operatorname{vol}(K)$이므로 (1)이 나옵니다.

(2)의 오른쪽에는 $\sqrt[n]{\operatorname{covol}(\mathfrak{L})}$이 있습니다. 격자를 $c$배로 늘이면 길이는 $c$배, 여부피는 $c^n$배가 되므로, 길이를 여부피로 어림하려면 $n$제곱근을 거쳐야 합니다. 남는 것은 차원에만 달린 상수입니다. 간단한 상수 $\sqrt{n}$은 공의 부피를 정육면체의 부피로 어림해서 얻은 것입니다.

## 증명

:::idea
$\lambda_1(K, \mathfrak{L})K$의 내부에는 $0$이 아닌 격자점이 없습니다. 이 내부에 볼록체 정리를 씁니다.
:::

:::hint
내부를 취해도 부피는 그대로입니다.
:::

:::proof
"연속 최소 ($n$)"은 [[successive-minima]]의 번호이다.

**1의 증명.** $\lambda_1 = \lambda_1(K, \mathfrak{L})$로 쓰고 $S = \operatorname{Int}(\lambda_1 K)$라 하자. 연속 최소 (1)의 (iii)에 의해 $S = \{x : \lVert x \rVert_K < \lambda_1\}$이다. 연속 최소 (1)의 (ii)에 의해 $x, y \in S$이고 $0 \le t \le 1$이면 $\lVert (1 - t)x + ty \rVert_K \le (1 - t)\lVert x \rVert_K + t\lVert y \rVert_K < \lambda_1$이고 $\lVert -x \rVert_K = \lVert x \rVert_K$이므로, $S$는 볼록이고 원점에 대해 대칭이다. 연속 최소 (1)의 (iv)와 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2), (5)에 의해 $S$는 조르당 가측이고 $\operatorname{vol}(S) = \lambda_1^n \operatorname{vol}(K)$이다. 연속 최소 (2)의 (ii)에 의해 $S$에 드는 $\mathfrak{L}$의 점은 $0$뿐이다. 따라서 [[minkowski-convex-body-theorem|민코프스키 볼록체 정리]]의 (1)에 의해 $\operatorname{vol}(S) \le 2^n \operatorname{covol}(\mathfrak{L})$이다.

**2의 증명.** $\lambda_1(\mathfrak{L})$이 가장 짧은 벡터의 노름이라는 것은 연속 최소 (6)의 (i)이다. (1)을 $K = C(0, 1)$에 쓰면 $\lambda_1(\mathfrak{L})^n \le 2^n \operatorname{covol}(\mathfrak{L})\kappa_n^{-1}$이고, [[nth-root|n제곱근]]의 (2), (4), (5)에 의해 첫째 부등식을 얻는다. [[volume-of-the-n-ball|n차원 공의 부피]]의 (4)에 의해 $\kappa_n^{-1} \le \bigl(\frac{\sqrt{n}}{2}\bigr)^n$이므로, 같은 번호들에 의해 $2\sqrt[n]{\operatorname{covol}(\mathfrak{L})\kappa_n^{-1}} \le 2 \cdot \frac{\sqrt{n}}{2} \sqrt[n]{\operatorname{covol}(\mathfrak{L})}$이다.

**3의 증명.** $K = \{x \in \mathbb{R}^n : \text{모든 } k \text{에서 } |x_k| \le 1\}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자]]의 (3), (5), (6)에 의해 콤팩트이고 볼록이며 내부가 공집합이 아니고 부피가 $2^n$이다. $K$는 원점에 대해 대칭이므로 대칭 볼록체이다. $t \ge 0$이면 $tK$는 모든 $k$에서 $|x_k| \le t$인 점 전체이다. (1)에 의해 $\lambda_1(K, \mathfrak{L})^n \le \operatorname{covol}(\mathfrak{L})$이고, 연속 최소 (2)의 (ii)에 의해 $\lVert x \rVert_K = \lambda_1(K, \mathfrak{L}) \le \sqrt[n]{\operatorname{covol}(\mathfrak{L})}$인 $0$이 아닌 $x \in \mathfrak{L}$이 있다.
:::

## 예시와 반례

:::example[$1$차원과 정육면체에서의 등호]
$n = 1$이면 대칭 볼록체는 $a > 0$에 대한 $\{te_1 : -a \le t \le a\}$이고 격자는 $d > 0$에 대한 $\{mde_1 : m \in \mathbb{Z}\}$입니다. $\lambda_1 = \frac{d}{a}$이고 부피는 $2a$이므로 (1)은 언제나 등식 $2d = 2d$입니다. $\mathbb{Z}^n$과 $K = \{x : \text{모든 } k \text{에서 } |x_k| \le 1\}$에서도 $\lambda_1 = 1$이고 부피가 $2^n$이어서 등호가 성립합니다.
:::

:::example[평면의 격자]
$n = 2$이면 $\kappa_2 = \pi$이므로 (2)의 첫째 부등식은 $\lambda_1(\mathfrak{L})^2 \le \frac{4}{\pi}\operatorname{covol}(\mathfrak{L}) \approx 1.273\operatorname{covol}(\mathfrak{L})$입니다. 육각 격자에서는 [[lattice-examples|격자의 예]]의 (3)에 의해 $\lambda_1^2 = \frac{2}{\sqrt{3}}\operatorname{covol} \approx 1.155\operatorname{covol}$이므로 이 한계에 꽤 가깝습니다. 둘째 부등식의 상수는 $2$입니다.
:::

:::counterexample[여부피가 $1$이고 아주 짧은 벡터를 가진 격자]
(2)는 위쪽 한계만 줍니다. $N$이 자연수일 때 $Ne_1$과 $\frac{1}{N}e_2$가 정하는 $\mathbb{R}^2$의 격자는 여부피가 $1$이지만 $\lambda_1 = \frac{1}{N}$입니다. 여부피만으로 $\lambda_1$을 아래에서 누를 수는 없습니다.
:::

## 확인 질문

:::check[$\mathbb{R}^4$의 여부피가 $1$인 격자에는 노름이 $\sqrt{2}$보다 작은 $0$이 아닌 점이 있다. (2)의 어느 부등식에서 나오는가?]
첫째 부등식입니다. $\kappa_4 = \frac{\pi^2}{2}$이므로 한계는 $2\sqrt[4]{2/\pi^2} \approx 1.342$이고 $\sqrt{2} \approx 1.414$보다 작습니다. 둘째 부등식의 한계는 $\sqrt{4} = 2$여서 이 결론을 주지 못합니다.
:::

:::check[(3)에서 한계 $\sqrt[n]{\operatorname{covol}(\mathfrak{L})}$을 더 작은 수로 바꿀 수 있는가?]
모든 격자에 통하는 식으로는 바꿀 수 없습니다. $\mathbb{Z}^n$은 여부피가 $1$이고, $0$이 아닌 정수점에는 절댓값이 $1$ 이상인 성분이 있습니다.
:::
