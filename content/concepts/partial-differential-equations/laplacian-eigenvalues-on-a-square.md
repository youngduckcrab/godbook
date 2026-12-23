---
title: 정사각형 위의 라플라시안의 고윳값
title_en: Eigenvalues of the Laplacian on a Square
aliases: [라플라시안의 고윳값, 정사각형 위의 디리클레 고윳값, Dirichlet eigenvalues of the Laplacian on a square, Laplacian eigenfunctions]
kind: theorem
field: partial-differential-equations
msc: ["35P05", "35J05", "11E25"]
level: undergrad
summary: "한 변의 길이가 π 인 정사각형에서 −lap u = λu 이고 변에서 0 인, 영함수가 아닌 u 가 있는 실수 λ 는 두 자연수의 제곱의 합으로 쓸 수 있는 수와 정확히 같다. 고유함수를 모두 구하고, 고유공간의 차원이 그렇게 쓰는 방법의 수라는 것, 가장 작은 고윳값이 2 라는 것, 2 가 아닌 고윳값의 고유함수는 부호가 바뀐다는 것을 증명한다."
requires: [real-function-space, real-number-arithmetic, order-properties-of-reals, finite-set, number-of-elements-is-unique, euclidean-metric-on-rn, open-set-in-metric-space, interior-and-closure, boundary, continuous-map, closed-box-in-rn, partial-derivative, second-partial-derivatives, rules-for-k-times-continuously-differentiable-maps, vector-fields-and-forms, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, riemann-integral-on-a-box, uniqueness-for-the-dirichlet-problem, sum-over-a-finite-set, subspace, linear-combination-and-span, linear-independence, basis, dimension, eigenvalue-and-eigenvector, sturm-liouville-eigenfunction-expansion, double-sine-series, derivatives-of-cosine-and-sine]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Eigenvalue Problems for the Laplacian Operator 절과 그 Eigenvalue Problem in a Rectangle 소절, laplace.tex:5745–5895"
    checked: original
    note: "출처는 고윳값을 열린집합에서 두 번 연속미분가능하고 그 폐포까지 한 번 연속미분가능하며 경계에서 0 인 함수로 정한다. 이 항목은 정사각형을 품는 열린집합에서 두 번 연속미분가능한 함수로 정한다. 출처는 변의 길이가 a, b 인 직사각형에서 변수분리로 고윳값 (mπ/a)² + (nπ/b)² 과 고유함수를 찾고, a = b 이면 (1, 2)와 (2, 1)이 일차독립인 고유함수 둘을 준다는 비고를 적는다. a = b = π 이면 (1)과 (2)의 수와 함수이다. 출처는 이 절의 계산을 'a more formal presentation' 이라 부르고 엄밀한 논의는 elliptic.tex 의 소절에서 한다고 적는다. 이 항목은 이중 사인 계수로 모든 고유함수를 구한다. 이 판의 laplace.tex:5859 의 경계 조건 F(0) = F(π) = 0 의 π 는 바로 앞(5827, 5829)과 뒤(5869)의 조건 F(a) = 0 으로 보아 a 의 오식이다."
  - ref: dionne-partial-differential-equations
    loc: "Eigenvalue Problems for the Laplacian Operator (continued) 소절, elliptic.tex:3094–3172"
    checked: original
    note: "서로 다른 고윳값의 고유함수가 직교한다는 것을 약해의 꼴로 증명한다. (4)의 (i)이 정사각형에서의 같은 결론이고, 이 항목은 계수가 0 이 아닌 짝이 겹치지 않는다는 것으로 얻는다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 2, Two dimensions, 1. Rectangle (pp.16–17)"
    checked: original
    note: "변의 길이가 L, M 인 직사각형의 디리클레 고윳값과 고유함수를 증명 없이 적고, L = M = π 일 때의 처음 고윳값을 겹친 수만큼 되풀이해 2, 5, 5, 8, 10, 10 으로 늘어놓는다. 예시 '작은 고윳값과 겹친 수'의 처음 네 고윳값이 이것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$Q = \{x \in \mathbb{R}^2 : 0 \le x_1 \le \pi,\ 0 \le x_2 \le \pi\}$, 변의 점, $s_{m,n}(x) = \sin(mx_1)\sin(nx_2)$, 이중 사인 계수 $c_{m,n}(u)$는 [[double-sine-series|정사각형 위의 이중 사인 급수]]의 것이다. 열린집합은 [[open-set-in-metric-space]], 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. $Q$에서 $\mathbb{R}$로의 함수 전체의 벡터공간 $\mathbb{R}^Q$는 [[real-function-space|실숫값 함수의 공간]]의 것이다.

**고윳값과 고유함수.** $\lambda$를 실수라 하자. 함수 $f : Q \to \mathbb{R}$ 가운데 다음 조건을 만족하는 것 전체의 집합을 $\mathsf{V}_\lambda$로 쓴다: $Q$를 포함하는 $\mathbb{R}^2$의 열린집합 $W$와 두 번 연속미분가능한 함수 $u : W \to \mathbb{R}$가 있어, $u$를 $Q$로 제한한 것이 $f$이고, $\partial Q$의 모든 점에서 $u = 0$이며, $Q$의 모든 점에서
$$
-\operatorname{lap} u = \lambda u
$$
이다. 영함수는 모든 $\lambda$에서 $\mathsf{V}_\lambda$의 원소이다. $\mathsf{V}_\lambda$에 영함수가 아닌 함수가 있을 때 $\lambda$를 $Q$ 위의 **라플라시안의 고윳값**(Dirichlet eigenvalue of the Laplacian)이라 하고, $\mathsf{V}_\lambda$의 영함수가 아닌 원소를 $\lambda$에 속하는 **고유함수**(eigenfunction)라 한다. 이 이름은 변에서 $0$이라는 조건을 포함한다.

$\operatorname{lap}$은 두 번 연속미분가능한 함수를 연속함수로 보내고, 그 값이 다시 두 번 연속미분가능하거나 변에서 $0$이라는 보장이 없다. 그래서 [[eigenvalue-and-eigenvector|선형사상의 고윳값]]의 말을 그대로 쓰지 않고 위처럼 따로 정한다. 변수가 하나일 때 같은 까닭으로 따로 정한 것이 [[sturm-liouville-eigenfunction-expansion|스투름–리우빌 문제의 고윳값]]이다.

실수 $\lambda$에 대하여
$$
\begin{aligned}
N_\lambda = \{&(m, n) \in \mathbb{N} \times \mathbb{N} : \\
&m^2 + n^2 = \lambda\}
\end{aligned}
$$
으로 쓴다. $N_\lambda$는 유한집합이다.

1. (고윳값) 실수 $\lambda$가 $Q$ 위의 라플라시안의 고윳값인 것은 정확히 $\lambda = m^2 + n^2$인 자연수 $m$, $n$이 있을 때이다. 이때 $s_{m,n}$은 $\lambda$에 속하는 고유함수이다.
2. (고유함수 전체) $\mathsf{V}_\lambda$는 $\mathbb{R}^Q$의 [[subspace|부분공간]]이다. $f \in \mathsf{V}_\lambda$이면
   $$
   f = \sum_{(m,n) \in N_\lambda} c_{m,n}(f)\,s_{m,n}
   $$
   이고, $(m, n) \notin N_\lambda$이면 $c_{m,n}(f) = 0$이다. 거꾸로 $N_\lambda$ 위의 실수 계수로 만든 $s_{m,n}$의 합은 모두 $\mathsf{V}_\lambda$의 원소이다. $N_\lambda$의 원소마다 $s_{m,n}$을 하나씩 늘어놓은 열은 $\mathsf{V}_\lambda$의 [[basis|기저]]이고, $\mathsf{V}_\lambda$의 [[dimension|차원]]은 $|N_\lambda|$이다.
3. (차원의 홀짝) $\lambda$가 고윳값일 때, $\mathsf{V}_\lambda$의 차원이 홀수인 것은 정확히 $\lambda = 2k^2$인 자연수 $k$가 있을 때이다.
4. (직교와 부호) $\lambda$, $\mu$가 서로 다른 실수이고 $f \in \mathsf{V}_\lambda$, $g \in \mathsf{V}_\mu$라 하자.
   - (i) $\int_Q fg = 0$이다.
   - (ii) 가장 작은 고윳값은 $2$이고, $\mathsf{V}_2 = \{\alpha s_{1,1} : \alpha \in \mathbb{R}\}$이다. $\operatorname{Int} Q$의 모든 점에서 $s_{1,1} > 0$이다.
   - (iii) $\lambda \ne 2$이고 $f$가 고유함수이면, $\operatorname{Int} Q$에 $f$의 값이 양수인 점과 음수인 점이 모두 있다.
5. (겹친 수의 예) $\lambda = 50$, $65$, $85$, $325$에서 $\mathsf{V}_\lambda$의 차원은 차례로 $3$, $4$, $4$, $6$이다.
:::

:::english
Let $Q$, $s_{m,n}$ and the double sine coefficients $c_{m,n}(u)$ be as for the double sine series on the square $0 \le x_1 \le \pi$, $0 \le x_2 \le \pi$. For a real number $\lambda$ let $\mathsf{V}_\lambda$ be the set of functions $f : Q \to \mathbb{R}$ that are restrictions of a twice continuously differentiable $u : W \to \mathbb{R}$, with $W \supseteq Q$ open, such that $u = 0$ on $\partial Q$ and $-\operatorname{lap} u = \lambda u$ on $Q$. If $\mathsf{V}_\lambda$ contains a function that is not identically zero, $\lambda$ is called an **eigenvalue of the Laplacian** on $Q$, and the elements of $\mathsf{V}_\lambda$ that are not identically zero are its **eigenfunctions**. The vanishing on the sides is part of the definition. Put $N_\lambda = \{(m, n) \in \mathbb{N} \times \mathbb{N} : m^2 + n^2 = \lambda\}$, a finite set.

1. A real number $\lambda$ is an eigenvalue if and only if $\lambda = m^2 + n^2$ for some natural numbers $m$, $n$, and then $s_{m,n}$ is an eigenfunction.
2. $\mathsf{V}_\lambda$ is a subspace of $\mathbb{R}^Q$; every $f \in \mathsf{V}_\lambda$ equals $\sum_{(m,n) \in N_\lambda} c_{m,n}(f)s_{m,n}$, with $c_{m,n}(f) = 0$ outside $N_\lambda$, and every such combination lies in $\mathsf{V}_\lambda$. The functions $s_{m,n}$ with $(m, n) \in N_\lambda$ form a basis, so $\dim \mathsf{V}_\lambda = |N_\lambda|$.
3. For an eigenvalue $\lambda$, $\dim \mathsf{V}_\lambda$ is odd if and only if $\lambda = 2k^2$ for some natural number $k$.
4. Let $\lambda \ne \mu$, $f \in \mathsf{V}_\lambda$, $g \in \mathsf{V}_\mu$. (i) $\int_Q fg = 0$. (ii) The smallest eigenvalue is $2$, $\mathsf{V}_2 = \{\alpha s_{1,1} : \alpha \in \mathbb{R}\}$, and $s_{1,1} > 0$ on $\operatorname{Int} Q$. (iii) If $\lambda \ne 2$ and $f$ is an eigenfunction, then $f$ takes both positive and negative values in $\operatorname{Int} Q$.
5. For $\lambda = 50, 65, 85, 325$ the dimensions of $\mathsf{V}_\lambda$ are $3, 4, 4, 6$.
:::

## 직관

정사각형 틀에 막을 씌워 두드리면 막은 여러 모양으로 떱니다. 한 모양을 지키며 커졌다 작아졌다 하는 떨림에서 그 모양이 고유함수이고, 고윳값이 클수록 빨리 떱니다. 틀에 붙은 자리는 움직이지 않으므로 변에서 $0$입니다.

변수를 나누면 $\sin(mx_1)\sin(nx_2)$ 꼴의 고유함수가 바로 보입니다. 그런데 이런 꼴이 아닌 고유함수가 더 있지 않은지는 변수를 나누는 계산만으로는 알 수 없습니다. 이중 사인 계수가 그것을 가려냅니다. $u$가 고윳값 $\lambda$의 고유함수이면 $-\operatorname{lap} u$의 계수는 한편으로 $\lambda c_{m,n}(u)$이고 다른 한편으로 $(m^2 + n^2)c_{m,n}(u)$입니다. 둘이 같으려면 $m^2 + n^2 = \lambda$가 아닌 자리의 계수가 모두 $0$이어야 합니다.

고윳값이 몇 겹인지는 $\lambda$를 두 자연수의 제곱의 합으로 쓰는 방법이 몇 가지인지를 묻는 정수론의 문제가 됩니다. $50 = 1 + 49 = 25 + 25 = 49 + 1$처럼 여러 방법이 있으면 서로 다른 모양이 같은 빠르기로 떱니다.

## 증명

:::idea
$c_{m,n}(-\operatorname{lap} u)$를 두 가지로 계산해 $(m^2 + n^2 - \lambda)\,c_{m,n}(u) = 0$을 얻습니다. 남은 계수는 유한 개이고, 계수가 함수를 정하므로 $u$는 그 유한 개의 $s_{m,n}$의 합입니다. 부호에 관한 (4)는 안쪽에서 양수인 $s_{1,1}$과의 직교에서 나옵니다.
:::

:::hint
$N_\lambda$의 원소 $(m, n)$에서 $m^2 \le \lambda$이고 $n^2 \le \lambda$입니다.
:::

:::hint
(3)에서는 $(m, n)$을 $(n, m)$으로 보내는 함수가 $N_\lambda$를 짝지어 준다는 것을 쓰세요.
:::

:::proof
$(m, n) \in N_\lambda$이면 $m \le m^2 < \lambda$이고 $n < \lambda$이므로 $N_\lambda$는 유한집합의 부분집합이고 유한하다.

**1과 2의 증명.** $f \in \mathsf{V}_\lambda$라 하고 $u : W \to \mathbb{R}$를 정의의 함수라 하자. $Q$에서 $-\operatorname{lap} u = \lambda u$이므로 $c_{m,n}(-\operatorname{lap} u) = \lambda\,c_{m,n}(u)$이다. 이중 사인 급수의 (5)의 (i)에 의해 이 수는 $(m^2 + n^2)\,c_{m,n}(u)$이기도 하다. 따라서 모든 자연수 $m$, $n$에서
$$
(m^2 + n^2 - \lambda)\,c_{m,n}(f) = 0
$$
이고, $(m, n) \notin N_\lambda$이면 $c_{m,n}(f) = 0$이다. $v = \sum_{(m,n) \in N_\lambda} c_{m,n}(f)\,s_{m,n}$이라 하면, 이중 사인 급수의 (1)의 (ii)에 의해 $v$의 이중 사인 계수는 모두 $f$의 것과 같다. 그 (3)에 의해 $Q$에서 $f = v$이다. $N_\lambda = \emptyset$이면 $f$는 영함수이다.

거꾸로 $a : N_\lambda \to \mathbb{R}$이고 $w = \sum_{(m,n) \in N_\lambda} a(m, n)\,s_{m,n}$이라 하자. 이중 사인 급수의 (1)의 (i)에 의해 $w$는 $W = \mathbb{R}^2$에서 두 번 연속미분가능하고 $\partial Q$에서 $0$이며
$$
\begin{aligned}
&-\operatorname{lap} w \\
&\quad = \sum_{(m,n) \in N_\lambda} (m^2 + n^2)\,a(m, n)\,s_{m,n} \\
&\quad = \lambda w
\end{aligned}
$$
이다. 그러므로 $w$의 $Q$로의 제한은 $\mathsf{V}_\lambda$의 원소이다.

이로써 $\mathsf{V}_\lambda$는 $N_\lambda$ 위의 실수 계수로 만든 $s_{m,n}$의 합 전체와 같고, $\mathbb{R}^Q$의 부분공간이다. $N_\lambda$의 원소를 늘어놓아 만든 $s_{m,n}$의 열은 $\mathsf{V}_\lambda$를 [[linear-combination-and-span|생성]]한다. 그 일차결합이 영함수이면 이중 사인 급수의 (1)의 (ii)에 의해 계수가 모두 $0$이므로 열은 [[linear-independence|일차독립]]이고, 따라서 기저이다. 차원은 $|N_\lambda|$이다. $N_\lambda = \emptyset$이면 빈 열이 기저이고 차원은 $0$이다. $\lambda$가 고윳값인 것은 정확히 $\mathsf{V}_\lambda \ne \{0\}$일 때, 곧 정확히 $N_\lambda \ne \emptyset$일 때이고, $(m, n) \in N_\lambda$이면 $c_{m,n}(s_{m,n}) = 1$이므로 $s_{m,n}$은 $Q$에서 영함수가 아니다.

**3의 증명.** $(m, n)$을 $(n, m)$으로 보내는 함수는 $N_\lambda$에서 $N_\lambda$로의 전단사이다. $m < n$인 원소 전체와 $m > n$인 원소 전체는 이 함수로 서로 옮겨지므로 개수가 같다. $m = n$인 원소는 $2m^2 = \lambda$일 때만 있고, 있으면 $m > 0$이므로 하나뿐이다. 따라서 $|N_\lambda|$가 홀수인 것은 정확히 $\lambda = 2k^2$인 자연수 $k$가 있을 때이다.

**4의 증명.** (i) $m^2 + n^2$이 $\lambda$이면서 $\mu$일 수는 없으므로 (2)에 의해 모든 $m$, $n$에서 $c_{m,n}(f)\,c_{m,n}(g) = 0$이다. 이중 사인 급수의 (2)의 (ii)에 의해 $\int_Q fg = 0$이다.

(ii) $m, n \ge 1$이면 $m^2 + n^2 \ge 2$이고 등호는 $m = n = 1$일 때만 성립한다. 곧 가장 작은 고윳값은 $2$이고 $N_2 = \{(1, 1)\}$이다. $x \in \operatorname{Int} Q$이면 $0 < x_1 < \pi$이고 $0 < x_2 < \pi$이다([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (5)). [[definition-of-pi|원주율]]의 (3)의 (i)에 의해 $0 < \xi \le \pi/2$이면 $\sin\xi > 0$이고, $\pi/2 < \xi < \pi$이면 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해 $\sin\xi = \sin(\pi - \xi) > 0$이다. 그러므로 $s_{1,1}(x) > 0$이다.

(iii) $f$가 $\operatorname{Int} Q$에서 음의 값을 갖지 않는다고 하자. $f$는 $\partial Q$에서 $0$이므로 $fs_{1,1}$은 $Q$에서 $0$ 이상인 연속함수이고, (i)에 의해 $\int_Q fs_{1,1} = 0$이다. [[uniqueness-for-the-dirichlet-problem|경계값이 조화함수를 정한다]]의 (1)에 의해 $Q$에서 $fs_{1,1} = 0$이고, $\operatorname{Int} Q$에서 $s_{1,1} > 0$이므로 그곳에서 $f = 0$이다. 그러면 $f$는 영함수가 되어 고유함수라는 것과 어긋난다. 그러므로 $f$는 음의 값을 갖는다. $-f$에 같은 말을 하면 $f$는 양의 값도 갖는다.

**5의 증명.** $m^2 + n^2 = \lambda$이면 $m^2 < \lambda$이므로, 제곱이 $\lambda$보다 작은 자연수 $m$마다 $\lambda - m^2$이 자연수의 제곱인지 보면 된다. $m \le n$인 짝은 다음과 같다.

| $\lambda$ | $m \le n$인 $(m, n)$ | $\lvert N_\lambda \rvert$ |
|---|---|---|
| $50$ | $(1, 7)$, $(5, 5)$ | $3$ |
| $65$ | $(1, 8)$, $(4, 7)$ | $4$ |
| $85$ | $(2, 9)$, $(6, 7)$ | $4$ |
| $325$ | $(1, 18)$, $(6, 17)$, $(10, 15)$ | $6$ |

$m < n$인 짝은 순서를 바꾼 것까지 둘, $m = n$인 짝은 하나로 센다. 결론은 (2)에서 나온다.
:::

## 예시와 반례

:::example[작은 고윳값과 겹친 수]
가장 작은 고윳값부터 늘어놓으면 $2$, $5$, $8$, $10$, $13$, $17$, $18$, $20$입니다. $2 = 1 + 1$, $8 = 4 + 4$, $18 = 9 + 9$는 $2k^2$ 꼴이고 고유공간이 $1$차원입니다. 나머지 $5 = 1 + 4$, $10 = 1 + 9$, $13 = 4 + 9$, $17 = 1 + 16$, $20 = 4 + 16$에서는 $2$차원입니다. $3$, $4$, $6$, $7$, $9$는 두 자연수의 제곱의 합이 아니므로 고윳값이 아닙니다.
:::

:::example[변수분리 꼴이 아닌 고윳값 5 의 고유함수]
$\sin(2\xi) = 2\sin\xi\cos\xi$이므로 $\mathsf{V}_5$의 원소 $s_{1,2} + s_{2,1}$은
$$
\begin{aligned}
&s_{1,2}(x) + s_{2,1}(x) \\
&\quad = 2\sin x_1\sin x_2 \\
&\qquad \cdot (\cos x_1 + \cos x_2)
\end{aligned}
$$
입니다. $\operatorname{Int} Q$에서 이 값이 $0$인 것은 정확히 $\cos x_1 = -\cos x_2$, 곧 $x_1 + x_2 = \pi$일 때입니다($-\cos x_2 = \cos(\pi - x_2)$이고 코사인은 $0$과 $\pi$ 사이에서 순감소합니다). $x_1$만의 함수와 $x_2$만의 함수의 곱이 $0$이 되는 자리는 축에 나란한 선들로 이루어지므로, 이 함수는 그런 곱이 아닙니다. 한편 $s_{1,2} - s_{2,1}$은 대각선 $x_1 = x_2$에서 $0$입니다.
:::

:::counterexample[변의 조건을 뺐을 때 생기는 다른 수]
$u(x) = \cos x_1$은 $\mathbb{R}^2$에서 $-\operatorname{lap} u = u$를 만족하고 영함수가 아니지만, $1$은 두 자연수의 제곱의 합이 아닙니다. $u$는 점 $(0, 0)$에서 $1$이므로 변에서 $0$이 아닙니다. $u(x) = \sin(x_1/2)\sin x_2$는 세 변에서 $0$이고 $-\operatorname{lap} u = \frac{5}{4}u$이지만 $x_1 = \pi$인 변에서는 $0$이 아닙니다. $\frac{5}{4}$도 이 항목의 고윳값이 아닙니다.
:::

:::counterexample[서로 다른 고윳값의 고유함수의 합]
$u = s_{1,1} + s_{1,2}$는 변에서 $0$이고 $-\operatorname{lap} u = 2s_{1,1} + 5s_{1,2}$입니다. 이것이 $\lambda u$이면 계수를 비교해 $\lambda = 2$이면서 $\lambda = 5$여야 하므로, $u$는 어떤 고윳값의 고유함수도 아닙니다.
:::

## 확인 질문

:::check[0 이나 음수가 고윳값일 수 있는가?]
아닙니다. (1)에 의해 고윳값은 두 자연수의 제곱의 합이므로 $2$ 이상입니다. $\lambda = 0$이면 $N_0 = \emptyset$이고 $\mathsf{V}_0$은 영함수만으로 이루어집니다. 이것은 변에서 $0$인 조화함수가 영함수라는 것과 맞습니다.
:::

:::check[고윳값 50 의 고유함수를 모두 쓰면 어떤 꼴인가?]
$N_{50} = \{(1, 7), (5, 5), (7, 1)\}$이므로 (2)에 의해 $\alpha s_{1,7} + \beta s_{5,5} + \gamma s_{7,1}$이고, 실수 $\alpha$, $\beta$, $\gamma$ 가운데 적어도 하나는 $0$이 아닙니다.
:::

:::check[안쪽에서 양수인 고유함수의 고윳값은 얼마인가?]
$2$입니다. (4)의 (iii)에 의해 $2$가 아닌 고윳값의 고유함수는 안쪽에서 음의 값도 갖습니다. $2$에 속하는 고유함수 $\alpha s_{1,1}$은 $\alpha > 0$일 때 안쪽에서 양수입니다.
:::
