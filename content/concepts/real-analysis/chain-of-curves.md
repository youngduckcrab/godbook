---
title: 곡선열
title_en: Chains of Curves
aliases: [이은 곡선열, 뒤집은 곡선열, 닫힌 곡선열, 꺾은선, chain of curves, joined chain of curves, reversed chain of curves, polygonal chain]
kind: definition
field: real-analysis
msc: ["26B05", "26B15"]
level: undergrad
summary: "끝과 처음이 이어진 유한 개의 연속미분가능한 곡선을 차례로 늘어놓은 곡선열과 그 시작점·끝점·상, 닫힌 곡선열을 정한다. 곡선열의 상이 공집합이 아닌 콤팩트 연결 집합이라는 것, 두 곡선열을 이은 곡선열, 뒤집은 곡선열, 점들을 선분 곡선으로 차례로 잇는 꺾은선과 그 이음·뒤집기를 함께 진술한다."
requires: [function, finite-set, mathematical-induction, family-of-sets, image-and-preimage, interval, compact-space, connected-space, chain-of-connected-sets, continuity-of-maps-into-rn, continuous-image-of-connected, connected-subsets-of-reals, curve-on-a-closed-interval]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2절 Path integrals, 9.2.1소절 Definition 9.2.1 의 둘째 문단과 Example 9.2.2 (p.71); 9.2.4소절 Exercise 9.2.12 (p.82); 9.3.1소절 Path independent integrals, Proposition 9.3.4 의 증명 (pp.85–86)"
    checked: original
    note: "출처는 꺾인 경로를 한 함수 γ : [a, b] → ℝⁿ 과 점 t_0 = a < t_1 < ⋯ < t_k = b 로 다루고(Definition 9.2.1 의 piecewise smooth path), 두 경로 α : [a, b] → ℝⁿ, β : [b, c] → ℝⁿ 을 α(b) = β(b) 일 때 한 함수로 이어 붙이는 것을 Exercise 9.2.12 로 둔다. 이 항목은 곡선들을 한 함수로 이어 붙이지 않고, 끝점과 시작점이 맞는 곡선의 유한 열로 둔다. 예시 '단위 정사각형의 둘레'는 출처 Example 9.2.2(단위 정사각형을 반시계 방향으로 도는 경로)와 같은 둘레를 같은 차례로 도는 것이고, 출처의 γ 를 [0, 1], [1, 2], [2, 3], [3, 4] 로 제한한 네 함수는 t 에서의 값이 차례로 σ_{(0,0),(1,0)}(t), σ_{(1,0),(1,1)}(t − 1), σ_{(1,1),(0,1)}(t − 2), σ_{(0,1),(0,0)}(t − 3) 인 함수이다. (3)과 (4)로 곡선열 Γ 뒤에 Γ⁻ 를 이어 닫힌 곡선열을 얻는 것은 출처 Proposition 9.3.4 의 증명(pp.85–86)이 x 에서 y 로 가는 두 경로 α, β : [0, 1] → U 로 [0, 1] 에서 α(t), (1, 2] 에서 β(2 − t) 인 닫힌 경로를 만드는 것과 같은 발상이다(출처는 같은 끝점을 갖는 두 경로를 한 함수로 잇고, 이 항목은 곡선의 열로 잇는다)."
  - ref: trench-real-analysis
    loc: "5.1 Structure of ℝⁿ, Theorem 5.1.20 앞의 Figure 5.1.7 과 문단, trench_real_analysis.tex:21003–21022"
    checked: original
    note: "출처는 점 X_1, …, X_k 와 X_i 에서 X_{i+1} 로의 선분 L_i (1 ≤ i ≤ k − 1) 가 X_1 에서 X_k 로의 꺾은선(polygonal path)을 이룬다고 하고, 모든 두 점이 S 안의 꺾은선으로 이어지면 S 를 polygonally connected 라 한다. (5)의 꺾은선은 출처의 선분 L_i (점의 집합) 자리에 선분 곡선 σ_{q_{j−1},q_j} 를 둔 곡선열이고, 상은 출처의 선분들의 합집합이다. 출처의 번호는 X_1 부터, 이 항목은 q_0 부터 붙인다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 길이 계산과 출처 정의를 표본 확인했다."
added: 2026-12-03
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$의 연속미분가능한 곡선과 그 시작점, 끝점, 상, 닫힌 곡선, "$S$ 안의", 선분 곡선 $\sigma_{p,q}$, 뒤집은 곡선 $\gamma^-$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이다. $\{1, \dots, k\}$는 [[finite-set]]의 것이고, 집합족과 그 합집합 $\bigcup$는 [[family-of-sets]]의 것이며, 콤팩트 부분집합은 [[compact-space]]의 것이고 연결 부분집합은 [[connected-space|연결공간]]의 것이다.

**곡선열.** $k$를 자연수라 하고, $1 \le j \le k$인 정수 $j$마다 실수 $a_j < b_j$와 $[a_j, b_j]$ 위의 연속미분가능한 곡선 $\gamma_j : [a_j, b_j] \to \mathbb{R}^n$이 정해져 있으며, $1 \le j < k$인 모든 $j$에서 $\gamma_j$의 끝점이 $\gamma_{j+1}$의 시작점, 곧 $\gamma_j(b_j) = \gamma_{j+1}(a_{j+1})$이라 하자. 이때 $\{1, \dots, k\}$에서 $j$를 $\gamma_j$로 보내는 함수를 **곡선열**(chain of curves)이라 하고 $(\gamma_1, \dots, \gamma_k)$로 쓴다. 곡선열 $\Gamma = (\gamma_1, \dots, \gamma_k)$의 **시작점**은 $\gamma_1(a_1)$, **끝점**은 $\gamma_k(b_k)$이고, 둘이 같으면 $\Gamma$를 **닫힌 곡선열**이라 한다. $\Gamma$의 **상**은 $k$개의 상의 합집합
$$
\bigcup \{\gamma_j([a_j, b_j]) : j \in \{1, \dots, k\}\},
$$
곧 어떤 $j$에서 $x \in \gamma_j([a_j, b_j])$인 $x \in \mathbb{R}^n$ 전체의 집합이다. $S \subseteq \mathbb{R}^n$이고 $\Gamma$의 상이 $S$의 부분집합이면 $\Gamma$를 **$S$ 안의** 곡선열이라 하고, $\Gamma$의 시작점이 $x$, 끝점이 $y$이면 $\Gamma$를 **$x$에서 $y$로 가는** 곡선열이라 한다.

다음이 성립한다. 아래에서 $\Gamma = (\gamma_1, \dots, \gamma_k)$는 곡선열이고 $\gamma_j$의 정의역은 $[a_j, b_j]$이다.

1. (곡선 하나) $\gamma$가 $[a, b]$ 위의 연속미분가능한 곡선이면 $(\gamma)$는 $k = 1$인 곡선열이고, 그 시작점, 끝점, 상은 $\gamma$의 시작점, 끝점, 상과 같다. $(\gamma)$가 닫힌 곡선열인 것은 정확히 $\gamma$가 닫힌 곡선일 때이다.
2. (상) $\Gamma$의 상은 $\mathbb{R}^n$의 공집합이 아닌 콤팩트 부분집합이고 연결 부분집합이다. $\Gamma$의 시작점과 끝점은 $\Gamma$의 상에 든다.
3. (**이은 곡선열**) $\Delta = (\delta_1, \dots, \delta_l)$이 곡선열이고 $\Gamma$의 끝점이 $\Delta$의 시작점이라 하자. $1 \le j \le k$이면 $j$를 $\gamma_j$로, $k + 1 \le j \le k + l$이면 $j$를 $\delta_{j - k}$로 보내는 $\{1, \dots, k + l\}$ 위의 함수는 곡선열이다. 이것을 $(\gamma_1, \dots, \gamma_k, \delta_1, \dots, \delta_l)$로 쓰고 $\Gamma$와 $\Delta$를 **이은 곡선열**이라 한다. 그 시작점은 $\Gamma$의 시작점, 끝점은 $\Delta$의 끝점이고, 상은 $\Gamma$의 상과 $\Delta$의 상의 합집합이다. 따라서 $\Gamma$와 $\Delta$가 $S$ 안의 곡선열이면 이은 곡선열도 $S$ 안의 곡선열이다.
4. (**뒤집은 곡선열**) $1 \le j \le k$에서 $j$를 $(\gamma_{k + 1 - j})^-$로 보내는 $\{1, \dots, k\}$ 위의 함수는 곡선열이다. 이것을 $\Gamma^- = (\gamma_k^-, \dots, \gamma_1^-)$로 쓰고 $\Gamma$의 **뒤집은 곡선열**이라 한다. $\Gamma^-$의 시작점은 $\Gamma$의 끝점, 끝점은 $\Gamma$의 시작점이고, 상은 $\Gamma$의 상과 같으며, $(\Gamma^-)^- = \Gamma$이다. $k = 1$이면 $(\gamma_1)^- = (\gamma_1^-)$이다. 또 (3)의 $\Gamma$, $\Delta$에서 $\Delta^-$의 끝점은 $\Gamma^-$의 시작점이고, $\Gamma$와 $\Delta$를 이은 곡선열을 뒤집은 것은 $\Delta^-$와 $\Gamma^-$를 이은 곡선열 $(\delta_l^-, \dots, \delta_1^-, \gamma_k^-, \dots, \gamma_1^-)$이다.
5. (**꺾은선**) $m$을 자연수라 하고, $0 \le i \le m$인 정수 $i$마다 $q_i \in \mathbb{R}^n$이 정해져 있다고 하자. $1 \le j \le m$에서 $j$를 선분 곡선 $\sigma_{q_{j-1}, q_j}$로 보내는 함수는 $q_0$에서 $q_m$으로 가는 곡선열이고, 그 상은 $q_{j-1}$과 $q_j$를 잇는 선분 $m$개의 합집합이다. 이 곡선열 $(\sigma_{q_0, q_1}, \dots, \sigma_{q_{m-1}, q_m})$을 $q_0, \dots, q_m$을 차례로 잇는 **꺾은선**(polygonal chain)이라 하고, 어떤 $m$과 $q_0, \dots, q_m$을 차례로 잇는 꺾은선인 곡선열을 꺾은선이라 한다.
   - (i) $p$, $q \in \mathbb{R}^n$이면 $(\sigma_{p,q})$는 $p$, $q$를 차례로 잇는 꺾은선이다($m = 1$).
   - (ii) $q_0, \dots, q_m$을 차례로 잇는 꺾은선을 뒤집은 곡선열은 $q_m, q_{m-1}, \dots, q_0$을 차례로 잇는 꺾은선, 곧 $0 \le i \le m$에서 $r_i = q_{m - i}$로 둔 $r_0, \dots, r_m$을 차례로 잇는 꺾은선이다.
   - (iii) $q_0, \dots, q_m$을 차례로 잇는 꺾은선과 $r_0, \dots, r_l$을 차례로 잇는 꺾은선에서 $q_m = r_0$이면, 둘을 이은 곡선열은 $0 \le i \le m$에서 $u_i = q_i$, $m + 1 \le i \le m + l$에서 $u_i = r_{i - m}$으로 둔 $u_0, \dots, u_{m+l}$을 차례로 잇는 꺾은선이다.

곡선열의 곡선의 개수 $k$를 길이라고 부르지 않는다(길이는 다른 뜻으로 쓴다). 이은 곡선열은 곡선들을 한 함수로 이어 붙인 것이 아니다. 복소해석의 경로열과 같은 방식으로 적지만, 이 항목의 곡선열은 $\mathbb{R}^n$의 곡선들로 이루어진다.
:::

:::english
For a natural number $n$, continuously differentiable curves in $\mathbb{R}^n$ and their initial points, terminal points, images, closed curves, "in $S$", segment curves $\sigma_{p,q}$ and reversed curves $\gamma^-$ are those of the entry on continuously differentiable curves on a closed interval.

**Chains of curves.** Let $k$ be a natural number, and for each integer $j$ with $1 \le j \le k$ let real numbers $a_j < b_j$ and a continuously differentiable curve $\gamma_j : [a_j, b_j] \to \mathbb{R}^n$ be given such that, for every $j$ with $1 \le j < k$, the terminal point of $\gamma_j$ is the initial point of $\gamma_{j+1}$. The function from $\{1, \dots, k\}$ sending $j$ to $\gamma_j$ is called a **chain of curves**, written $(\gamma_1, \dots, \gamma_k)$. Its **initial point** is $\gamma_1(a_1)$, its **terminal point** is $\gamma_k(b_k)$, and it is a **closed chain** if these coincide. Its **image** is the union of the $k$ images. It is a chain **in $S$** if its image is a subset of $S$, and a chain **from $x$ to $y$** if its initial point is $x$ and its terminal point is $y$.

The following hold, where $\Gamma = (\gamma_1, \dots, \gamma_k)$ is a chain of curves.

1. (One curve) If $\gamma$ is a continuously differentiable curve, then $(\gamma)$ is a chain with $k = 1$ having the same initial point, terminal point and image as $\gamma$; it is closed exactly when $\gamma$ is closed.
2. (Image) The image of $\Gamma$ is a nonempty compact and connected subset of $\mathbb{R}^n$ containing the initial and terminal points of $\Gamma$.
3. (**Joined chains**) If $\Delta = (\delta_1, \dots, \delta_l)$ is a chain whose initial point is the terminal point of $\Gamma$, then $(\gamma_1, \dots, \gamma_k, \delta_1, \dots, \delta_l)$ is a chain, called the chain **joining** $\Gamma$ and $\Delta$. Its initial point is that of $\Gamma$, its terminal point is that of $\Delta$, and its image is the union of the two images. If $\Gamma$ and $\Delta$ are in $S$, so is the joined chain.
4. (**Reversed chains**) $\Gamma^- = (\gamma_k^-, \dots, \gamma_1^-)$ is a chain, the **reversed chain** of $\Gamma$. Its initial point is the terminal point of $\Gamma$ and vice versa, its image is that of $\Gamma$, and $(\Gamma^-)^- = \Gamma$; for $k = 1$, $(\gamma_1)^- = (\gamma_1^-)$. The reverse of the chain joining $\Gamma$ and $\Delta$ is the chain joining $\Delta^-$ and $\Gamma^-$.
5. (**Polygonal chains**) For a natural number $m$ and points $q_0, \dots, q_m \in \mathbb{R}^n$, $(\sigma_{q_0, q_1}, \dots, \sigma_{q_{m-1}, q_m})$ is a chain from $q_0$ to $q_m$ whose image is the union of the $m$ segments; it is the **polygonal chain** through $q_0, \dots, q_m$ in order. (i) $(\sigma_{p,q})$ is a polygonal chain. (ii) The reverse of the polygonal chain through $q_0, \dots, q_m$ is the polygonal chain through $q_m, \dots, q_0$. (iii) If $q_m = r_0$, the chain joining the polygonal chains through $q_0, \dots, q_m$ and through $r_0, \dots, r_l$ is the polygonal chain through $q_0, \dots, q_m, r_1, \dots, r_l$.

The number $k$ of curves is not called the length of the chain. A joined chain is not a single function obtained by gluing curves. Chains are written as the chains of paths of complex analysis, but here they consist of curves in $\mathbb{R}^n$.
:::

## 직관

곡선열은 여러 구간으로 나눠 걷는 여정의 기록입니다. 각 구간이 연속미분가능한 곡선이고, "앞 구간이 끝난 자리에서 다음 구간이 시작한다"가 $\gamma_j(b_j) = \gamma_{j+1}(a_{j+1})$입니다. 구간마다 시계를 새로 맞추어도 되므로 정의역 $[a_j, b_j]$가 서로 겹치거나 떨어져 있어도 상관없습니다. 그래서 정사각형의 둘레처럼 모서리에서 방향이 바뀌는 길을 한 함수로 이어 붙이지 않고 그대로 다룰 수 있습니다.

뒤집은 곡선열은 같은 여정을 끝에서부터 거꾸로 걷는 것입니다. 마지막 구간을 거꾸로 걷는 것이 첫 구간이 되므로 차례도 뒤집힙니다((4)). 꺾은선은 점들을 선분으로 차례로 이은 길입니다.

상이 연결인 까닭은 사슬입니다. 각 곡선의 상은 연결이고, 이웃한 두 곡선의 상은 이음매의 점 $\gamma_j(b_j) = \gamma_{j+1}(a_{j+1})$을 함께 가집니다.

## 증명

:::idea
(2)는 곡선 하나의 상이 콤팩트하고 연결이라는 것을 유한 개로 넓힙니다: 콤팩트는 두 집합의 합집합에 대한 귀납으로, 연결은 이웃한 상이 이음매의 점을 공유하는 사슬로 봅니다. 나머지는 끝점과 시작점을 맞추어 보는 계산입니다.
:::

:::hint
(4)에서 $\Gamma^-$의 $j$번째 곡선은 $\gamma_{k+1-j}^-$이고 $(j+1)$번째 곡선은 $\gamma_{k-j}^-$입니다. 앞의 끝점은 $\gamma_{k+1-j}(a_{k+1-j})$, 뒤의 시작점은 $\gamma_{k-j}(b_{k-j})$입니다.
:::

:::proof
"곡선 (n)"은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 번호이다. $1 \le j \le k$마다 $A_j = \gamma_j([a_j, b_j])$로 둔다.

**1의 증명.** $k = 1$이면 "$1 \le j < k$인 모든 $j$에서"의 조건은 따질 $j$가 없어 성립하므로 $(\gamma)$는 곡선열이다. 정의에 의해 그 시작점은 $\gamma(a)$, 끝점은 $\gamma(b)$이고 상은 $\bigcup \{\gamma([a, b])\} = \gamma([a, b])$이다. 따라서 $(\gamma)$가 닫힌 것은 정확히 $\gamma(a) = \gamma(b)$일 때이다.

**2의 증명.** 곡선 (1)에 의해 각 $A_j$는 $\mathbb{R}^n$의 공집합이 아닌 콤팩트 부분집합이고 연결 부분집합이다. $1 \le m \le k$인 $m$마다 $B_m = \bigcup \{A_j : j \in \{1, \dots, m\}\}$로 두자. [[chain-of-connected-sets|연결집합의 사슬]]의 (1)을 $T = \{1, \dots, k\}$에 쓰면 $B_1 = A_1$이고 $m < k$이면 $B_{m+1} = B_m \cup A_{m+1}$이며 $B_k$는 $\Gamma$의 상이다. [[mathematical-induction|수학적 귀납법]]으로 모든 $m$에서 $B_m$이 콤팩트임을 보인다: $B_1 = A_1$은 콤팩트이고, $B_m$이 콤팩트이면 [[compact-space]]의 (6)에 의해 $B_m \cup A_{m+1}$은 콤팩트이다. 따라서 $\Gamma$의 상 $B_k$는 콤팩트이고, $A_1 \subseteq B_k$이며 $A_1 \ne \emptyset$이므로 공집합이 아니다. 연결: $1 \le j < k$이면 $\gamma_j(b_j) \in A_j$이고 $\gamma_j(b_j) = \gamma_{j+1}(a_{j+1}) \in A_{j+1}$이므로 $A_j \cap A_{j+1} \ne \emptyset$이다. 그래서 $A_1, \dots, A_k$는 연결집합의 사슬을 이루고, 같은 항목의 (2)에 의해 $\Gamma$의 상은 연결 부분집합이다. 시작점 $\gamma_1(a_1)$은 $A_1$에, 끝점 $\gamma_k(b_k)$는 $A_k$에 들고 둘 다 상의 부분집합이다.

**3의 증명.** $\Lambda$를 진술의 $\{1, \dots, k + l\}$ 위의 함수라 하고 $\lambda_j$를 그 $j$에서의 값이라 하자. 각 $\lambda_j$는 연속미분가능한 곡선이다. $1 \le j < k + l$일 때 $\lambda_j$의 끝점이 $\lambda_{j+1}$의 시작점임을 세 경우로 본다. $j < k$이면 $\lambda_j = \gamma_j$, $\lambda_{j+1} = \gamma_{j+1}$이고 $\Gamma$가 곡선열이므로 성립한다. $j = k$이면 $\lambda_k = \gamma_k$, $\lambda_{k+1} = \delta_1$이고, $\gamma_k$의 끝점은 $\Gamma$의 끝점, $\delta_1$의 시작점은 $\Delta$의 시작점이며 둘은 가정에 의해 같다. $k < j$이면 $\lambda_j = \delta_{j-k}$, $\lambda_{j+1} = \delta_{j-k+1}$이고 $1 \le j - k < l$이므로 $\Delta$가 곡선열이라는 것에서 성립한다. 따라서 $\Lambda$는 곡선열이다. 시작점은 $\lambda_1 = \gamma_1$의 시작점, 끝점은 $\lambda_{k+l} = \delta_l$의 끝점이다. 상: $x$가 $\Lambda$의 상에 드는 것은 어떤 $j \le k$에서 $x \in \gamma_j$의 상이거나 어떤 $j' = j - k \in \{1, \dots, l\}$에서 $x \in \delta_{j'}$의 상일 때이고, 곧 $x$가 $\Gamma$의 상이나 $\Delta$의 상에 들 때이다. 두 상이 $S$의 부분집합이면 그 합집합도 그렇다.

**4의 증명.** $1 \le j \le k$이면 $1 \le k + 1 - j \le k$이므로 함수가 정해지고, 곡선 (4)에 의해 각 $\gamma_{k+1-j}^-$는 연속미분가능한 곡선이다. $1 \le j < k$이면, 곡선 (4)에 의해 $\gamma_{k+1-j}^-$의 끝점은 $\gamma_{k+1-j}(a_{k+1-j})$이고 $\gamma_{k-j}^-$의 시작점은 $\gamma_{k-j}(b_{k-j})$이다. $i = k - j$로 두면 $1 \le i < k$이고, $\Gamma$가 곡선열이므로 $\gamma_i(b_i) = \gamma_{i+1}(a_{i+1})$이다. 곧 두 점은 같다. 따라서 $\Gamma^-$는 곡선열이다. 시작점은 $\gamma_k^-$의 시작점 $\gamma_k(b_k)$, 곧 $\Gamma$의 끝점이고, 끝점은 $\gamma_1^-$의 끝점 $\gamma_1(a_1)$, 곧 $\Gamma$의 시작점이다. 곡선 (4)에 의해 각 $\gamma_i^-$의 상은 $\gamma_i$의 상과 같고, $i \in \{1, \dots, k\}$이면 $j = k + 1 - i$도 $\{1, \dots, k\}$의 원소이고 $i = k + 1 - j$이므로, $\Gamma^-$의 상에 드는 점과 $\Gamma$의 상에 드는 점은 같다. $(\Gamma^-)^-$의 $j$번째 곡선은 $\Gamma^-$의 $(k + 1 - j)$번째 곡선을 뒤집은 것, 곧 $(\gamma_{k+1-(k+1-j)}^-)^- = (\gamma_j^-)^- = \gamma_j$이다(곡선 (4)). $k = 1$이면 정의에서 바로 $(\gamma_1)^- = (\gamma_1^-)$이다. 이은 곡선열: $\Delta^-$의 끝점은 $\Delta$의 시작점이고 $\Gamma^-$의 시작점은 $\Gamma$의 끝점이며 가정에 의해 둘은 같다. $\Lambda$를 $\Gamma$와 $\Delta$를 이은 곡선열이라 하면 $\Lambda^-$의 $j$번째 곡선은 $\lambda_{k+l+1-j}^-$이다. $1 \le j \le l$이면 $k + 1 \le k + l + 1 - j$이므로 이것은 $\delta_{l+1-j}^-$, 곧 $\Delta^-$의 $j$번째 곡선이고, $l + 1 \le j \le k + l$이면 $k + l + 1 - j \le k$이므로 이것은 $\gamma_{k+1-(j-l)}^-$, 곧 $\Gamma^-$의 $(j - l)$번째 곡선이다. 이것은 $\Delta^-$와 $\Gamma^-$를 이은 곡선열의 $j$번째 곡선과 같다.

**5의 증명.** 곡선 (3)에 의해 각 $\sigma_{q_{j-1}, q_j}$는 $[0, 1]$ 위의 연속미분가능한 곡선이고 시작점은 $q_{j-1}$, 끝점은 $q_j$이며 상은 $q_{j-1}$과 $q_j$를 잇는 선분이다. $1 \le j < m$이면 $\sigma_{q_{j-1}, q_j}$의 끝점 $q_j$는 $\sigma_{q_j, q_{j+1}}$의 시작점이다. 따라서 곡선열이고, 시작점은 $q_0$, 끝점은 $q_m$이다.
(i) $m = 1$, $q_0 = p$, $q_1 = q$인 경우이다.
(ii) (4)에 의해 뒤집은 곡선열의 $j$번째 곡선은 $(\sigma_{q_{m-j}, q_{m+1-j}})^-$이고, 곡선 (4)에 의해 이것은 $\sigma_{q_{m+1-j}, q_{m-j}} = \sigma_{r_{j-1}, r_j}$이다.
(iii) (3)에 의해 이은 곡선열의 $j$번째 곡선은 $j \le m$이면 $\sigma_{q_{j-1}, q_j} = \sigma_{u_{j-1}, u_j}$이다. $m + 1 \le j \le m + l$이면 그것은 $\sigma_{r_{j-m-1}, r_{j-m}}$이다. $j = m + 1$이면 $r_0 = q_m = u_m$, $r_1 = u_{m+1}$이고, $j \ge m + 2$이면 $r_{j-m-1} = u_{j-1}$, $r_{j-m} = u_j$이다. 어느 경우든 $\sigma_{u_{j-1}, u_j}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[단위 정사각형의 둘레]
$q_0 = (0, 0)$, $q_1 = (1, 0)$, $q_2 = (1, 1)$, $q_3 = (0, 1)$, $q_4 = (0, 0)$을 차례로 잇는 꺾은선
$$
\begin{aligned}
\Gamma = (&\sigma_{q_0, q_1}, \sigma_{q_1, q_2}, \\
&\sigma_{q_2, q_3}, \sigma_{q_3, q_4})
\end{aligned}
$$
은 $q_0 = q_4$이므로 닫힌 곡선열이고, 상은 단위 정사각형의 네 변의 합집합입니다. 네 곡선의 정의역은 모두 $[0, 1]$로 같습니다. 곡선열은 정의역을 이어 붙이지 않으므로 이래도 됩니다.
:::

:::example[되돌아오는 꺾은선]
$p$, $q \in \mathbb{R}^n$이면 $(\sigma_{p,q}, \sigma_{q,p})$는 $p, q, p$를 차례로 잇는 꺾은선이고, $p$에서 출발해 $p$로 돌아오므로 닫힌 곡선열입니다. 상은 $p$와 $q$를 잇는 선분 하나입니다. (4)에 의해 이 곡선열을 뒤집은 것은 $((\sigma_{q,p})^-, (\sigma_{p,q})^-) = (\sigma_{p,q}, \sigma_{q,p})$로 자기 자신입니다.
:::

:::counterexample[끝점이 맞지 않는 늘어놓기]
$\gamma_1 = \sigma_{(0,0),(1,0)}$, $\gamma_2 = \sigma_{(0,1),(1,1)}$이면 $\gamma_1$의 끝점 $(1, 0)$과 $\gamma_2$의 시작점 $(0, 1)$이 다르므로 $(\gamma_1, \gamma_2)$는 곡선열이 아닙니다. 두 상의 합집합 $E = \{(t, 0) : 0 \le t \le 1\} \cup \{(t, 1) : 0 \le t \le 1\}$은 연결 부분집합도 아닙니다. 둘째 좌표 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 연속이고 $E$를 $\{0, 1\}$로 보냅니다. $E$가 연결이면 [[continuous-image-of-connected|연결집합의 연속 상]]의 (2)에 의해 $\{0, 1\}$이 $\mathbb{R}$의 연결 부분집합이어야 하는데, $0 < 1/2 < 1$이고 $1/2 \notin \{0, 1\}$이므로 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (1)에 의해 그렇지 않습니다. 그래서 (2)의 연결에는 이웃한 곡선의 끝점과 시작점이 맞는다는 조건이 쓰입니다.
:::

## 확인 질문

:::check[곡선열 $\Gamma$와 $\Gamma^-$는 언제든 이을 수 있는가?]
그렇습니다. (4)에 의해 $\Gamma^-$의 시작점은 $\Gamma$의 끝점이므로 (3)의 조건이 맞습니다. 이은 곡선열은 $\Gamma$의 시작점에서 출발해 $\Gamma^-$의 끝점, 곧 $\Gamma$의 시작점으로 돌아오므로 닫힌 곡선열입니다.
:::

:::check[$S$가 볼록집합이고 $q_0, \dots, q_m \in S$이면 그 꺾은선은 $S$ 안의 곡선열인가?]
그렇습니다. [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (3)에 의해 각 $\sigma_{q_{j-1}, q_j}$의 상은 $S$에 들고, 상의 합집합도 $S$에 듭니다.
:::
