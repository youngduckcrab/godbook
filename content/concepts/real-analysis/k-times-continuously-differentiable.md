---
title: k번 연속미분가능한 함수
title_en: k Times Continuously Differentiable Function
aliases: [k번 연속미분가능, 고계 연속미분가능, Cᵏ 함수, k-times continuously differentiable, C^k function]
kind: definition
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: ℝⁿ 의 열린집합 위의 실숫값 함수가 0번 연속미분가능하다는 것은 연속이라는 것이고, k + 1번 연속미분가능하다는 것은 연속이고 모든 편도함수가 열린집합 전체에서 있으며 그것들이 k번 연속미분가능하다는 것이다. 사상은 성분마다 정한다. 한 번과 두 번은 앞의 연속미분가능, 두 번 연속미분가능과 같고, 차수를 내리거나 열린 부분집합으로 줄여도 성립하며, 한 변수에서는 k계 도함수가 연속이라는 것과 같다.
requires: [function, power-set, mathematical-induction, recursion-theorem, real-number-arithmetic, absolute-value, triangle-inequality, interval, limit-of-a-function, continuous-function, derivative, derivative-rules, higher-derivative, standard-basis, metric-space-examples, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, continuity-agrees-with-analysis, pointwise-convergence, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, total-derivative, total-derivative-examples, derivative-in-one-variable-and-total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, second-partial-derivatives]
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.6절 Higher order derivatives, 첫 부분과 Definition 8.6.1 과 그 뒤 문단 (p.60); 8.3절 8.3.5소절 Exercises 의 연습문제 8.3.2 (p.43)"
    checked: original
    note: "출처(p.60)는 ∂f/∂x_ℓ 이 U 의 모든 점에서 있으면 그 함수의 편도함수를 생각하고, k − 1계 편도함수가 x_{ℓ_k} 에 대해 미분가능하면 그 편도함수를 k계 편도함수라 하여 고계 편도함수를 귀납적으로 정의한다. Definition 8.6.1(p.60)은 열린집합 U ⊂ ℝⁿ 위의 f : U → ℝ 가 k계까지의 모든 차수의 모든 편도함수가 있고 연속일 때 k-times continuously differentiable function, 또는 C^k function 이라 한다. 이 항목은 편미분하는 변수의 열(길이 k 까지)마다 편도함수를 따로 세우지 않고 'k + 1번 연속미분가능 = 연속이고 모든 편도함수가 U 위에서 있으며 그것들이 k번 연속미분가능'이라는 k 에 대한 재귀로 정의하고, k = 0(연속)부터 시작한다. 두 정의가 같다는 것은 이 항목이 진술하지 않는다. 출처는 바로 뒤 문단(p.60)에서 C¹ 함수가 Proposition 8.4.6 에 의해 앞의 정의와 같다고 적고, k계 편도함수만 있고 연속이라고 요구해도 되었을 것이라 하며, 낮은 차수의 편도함수는 미분가능하므로 연속이라고 적는다. 이 항목의 (1)의 (ii)가 앞의 일치를 이 항목의 정의로 증명한 것이다. 출처는 사상 f : U → ℝᵐ 의 C^k 를 따로 정의하지 않고, 이 항목은 성분마다 정한다. 이 항목은 기호 C^k 를 두지 않는다. 확인 질문 '$\\mathbb{R}^n$ 위에서 $x$에서의 값이 $\\lVert x \\rVert$인 노름 함수는 0번 연속미분가능한가, 1번 연속미분가능한가?'는 출처 연습문제 8.3.2(p.43: √(x² + y²) 가 원점에서 미분가능하지 않음을 보여라)와 같은 대상을 다룬다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, 고계 편도함수의 기호 문단과 Example 5.3.3, trench_real_analysis.tex:22657–22700; Theorem 5.3.4, tex:22861–22890; 2.5 Taylor's Theorem, 연습문제 2.5.4, tex:8132–8144 와 그 답, tex:39575"
    checked: original
    note: "출처(tex:22657–22677)는 f_{x_i} 가 집합 D 의 모든 점에서 있으면 그 함수의 편도함수를 생각하고, x_{i_1}, …, x_{i_r} 에 대해 차례로 미분한 것을 r계 편도함수라 한다. 출처 Theorem 5.3.4(tex:22861)는 'f and all its partial derivatives of order ≤ r are continuous on an open subset S' 라는 가정을 쓰는데, 이것은 f 자신의 연속까지 요구한다는 점에서 이 항목의 r번 연속미분가능의 정의와 같은 꼴의 조건이다. 예시 '좌표의 곱 $x_1 x_2$'는 출처 Example 5.3.3(tex:22679: 3x²y³ + xy 의 일계·이계·삼계 편도함수를 계산한다)과 같은 종류의 계산이다. 반례 '한 번이지만 두 번은 아닌 $t\\lvert t \\rvert$를 옮긴 함수'의 t|t| 는 출처 연습문제 2.5.4 (b)의 답(tex:39575, 'Counterexample: Let x_0=0 and f(x)=x|x|')이 f″(0) 이 없는 함수로 드는 것과 같은 대상이다."
  - ref: lebl-basic-analysis
    loc: "4.3절 Taylor's theorem, 4.3.3절 Exercises 의 Exercise 4.3.3 (p.174)"
    checked: original
    note: "반례 '한 번이지만 두 번은 아닌 $t\\lvert t \\rvert$를 옮긴 함수'는 출처 연습문제 4.3.3(p.174: f(x) = |x|³ 의 f′, f″ 을 구하고 f^(3)(0) 이 없음을 보여라)과 같은 발상, 곧 절댓값의 거듭제곱으로 어느 차수에서 도함수가 끊기는 함수를 만드는 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench 합성 고계 도함수 문단 메모 대조). 자기 검토에서 경계 경우의 문장과 메모를 고쳤고, 단원 마무리에서 390px 에서 넘친 식 하나를 나눴다."
added: 2026-12-02
---

:::statement
$n$, $m$은 자연수이다. $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, $\mathbb{R}$에는 보통 거리를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (1), (3))를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 열린집합은 [[open-set-in-metric-space]]의 것이다. 성분 함수 $f_i$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 것이고, 편도함수 $\partial_j g(x)$, $\partial_j f(x)$, "$\partial_j g(x)$가 있다"와 함수 $\partial_j g : U \to \mathbb{R}$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이다. 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이고, 이계 편도함수와 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]]의 것이다. "$U$에서 $\mathbb{R}$로의 사상 전체의 집합"은 [[pointwise-convergence|사상의 열과 점별 수렴]]의 것이고, 멱집합 $\mathscr{P}$는 [[power-set]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고 $k$는 $0$ 이상인 정수이다.

**k번 연속미분가능.** 함수 $g : U \to \mathbb{R}$가 **$k$번 연속미분가능하다**($k$ times continuously differentiable)는 것을 $k$에 대한 재귀로 다음과 같이 정한다.

- $g$가 $0$번 연속미분가능하다는 것은 정확히 $g$가 연속일 때이다.
- $g$가 $k + 1$번 연속미분가능하다는 것은 정확히 다음 셋이 모두 성립할 때이다. (가) $g$는 연속이다. (나) 모든 $j \in \{1, \dots, n\}$에서 $U$의 모든 점에서 $\partial_j g$가 있다. (다) 모든 $j \in \{1, \dots, n\}$에서 함수 $\partial_j g : U \to \mathbb{R}$는 $k$번 연속미분가능하다.

이 재귀는 다음과 같이 정해진다. $U$에서 $\mathbb{R}$로의 사상 전체의 집합을 $\mathcal{F}_U$라 하자(이 항목 안에서만 쓰는 이름이다). $\mathcal{F}_U$의 부분집합 $\mathcal{A}$마다, (가)와 (나)를 만족하고 모든 $j$에서 $\partial_j g \in \mathcal{A}$인 $g \in \mathcal{F}_U$ 전체의 집합 $\Psi(\mathcal{A})$가 정해진다. [[recursion-theorem|재귀 정리]]의 (1)에 의해 $(j, \mathcal{A})$에서의 값이 $\Psi(\mathcal{A})$인 함수 $\mathbb{N} \times \mathscr{P}(\mathcal{F}_U) \to \mathscr{P}(\mathcal{F}_U)$가 있고, 재귀 정리에 의해 $\mathcal{S}(1)$이 연속인 $g \in \mathcal{F}_U$ 전체의 집합이고 모든 자연수 $j$에서 $\mathcal{S}(j + 1) = \Psi(\mathcal{S}(j))$인 함수 $\mathcal{S} : \mathbb{N} \to \mathscr{P}(\mathcal{F}_U)$가 정확히 하나 있다. "$g$가 $k$번 연속미분가능하다"는 $g \in \mathcal{S}(k + 1)$이라는 뜻이고, 위의 두 줄은 정확히 $\mathcal{S}(1)$과 $\mathcal{S}(k + 2) = \Psi(\mathcal{S}(k + 1))$을 말한 것이다.

**사상.** 사상 $f : U \to \mathbb{R}^m$이 **$k$번 연속미분가능하다**는 것은 정확히 모든 $i \in \{1, \dots, m\}$에서 성분 함수 $f_i : U \to \mathbb{R}$가 $k$번 연속미분가능할 때이다. $g : U \to \mathbb{R}$에 대하여 $x$에서의 값이 $g(x)e_1$인 사상($e_1$은 $\mathbb{R}^1$의 [[standard-basis|표준기저]]이다) $ge_1 : U \to \mathbb{R}^1$의 하나뿐인 성분 함수는 $g$이므로, $ge_1$이 $k$번 연속미분가능한 것은 정확히 $g$가 그럴 때이다.

다음이 성립한다. 아래에서 $g : U \to \mathbb{R}$, $f : U \to \mathbb{R}^m$이다.

1. (낮은 차수와의 일치)
   - (i) $g$가 $0$번 연속미분가능한 것은 정확히 $g$가 연속일 때이고, $f$가 $0$번 연속미분가능한 것은 정확히 $f$가 연속일 때이다.
   - (ii) $g$가 $1$번 연속미분가능한 것은 정확히 $g$가 연속미분가능할 때이고, $f$가 $1$번 연속미분가능한 것은 정확히 $f$가 연속미분가능할 때이다.
   - (iii) $g$가 $2$번 연속미분가능한 것은 정확히 $g$가 두 번 연속미분가능할 때이다.
2. (차수를 한 단계씩)
   - (i) $g$가 $k + 1$번 연속미분가능한 것은 정확히 $g$가 연속미분가능하고 모든 $j \in \{1, \dots, n\}$에서 함수 $\partial_j g : U \to \mathbb{R}$가 $k$번 연속미분가능할 때이다. $f$가 $k + 1$번 연속미분가능한 것은 정확히 $f$가 연속미분가능하고 모든 $j$에서 함수 $\partial_j f : U \to \mathbb{R}^m$이 $k$번 연속미분가능할 때이다. ($g$나 $f$가 연속미분가능하면 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 이 편도함수들은 $U$의 모든 점에서 있다.)
   - (ii) $g$가 $k + 1$번 연속미분가능하면 $k$번 연속미분가능하다. 따라서 $g$가 $k$번 연속미분가능하고 $r$이 $0 \le r \le k$인 정수이면 $g$는 $r$번 연속미분가능하다. $f$도 같다.
   - (iii) $k$번 연속미분가능한 $g$와 $f$는 연속이다. $k \ge 1$이면 $k$번 연속미분가능한 $g$와 $f$는 연속미분가능하다.
3. (제한) $W \subseteq U$가 열린집합이고 $g$가 $k$번 연속미분가능하면, $g$를 $W$로 제한한 함수 $g|_W : W \to \mathbb{R}$는 $k$번 연속미분가능하다. $f$도 같다.
4. (한 변수) $I$가 구간이고 $\mathbb{R}$의 열린집합이라 하자. 옮긴 집합 $U_I = \{te_1 : t \in I\} \subseteq \mathbb{R}^1$과 실함수 $u : I \to \mathbb{R}$를 옮긴 함수 $\hat{u} : U_I \to \mathbb{R}$는 [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 것이고, "$k$번 미분가능"과 $k$계 도함수 $u^{(k)}$는 [[higher-derivative|고계 도함수]]의 것이며, 연속함수는 [[continuous-function]]의 것이다. 그러면 $\hat{u}$가 $k$번 연속미분가능한 것은 정확히 $u$가 $k$번 미분가능하고 $u^{(k)}$가 연속함수일 때이다.
:::

:::english
$n$ and $m$ are natural numbers. $\mathbb{R}^n$ and $\mathbb{R}^m$ carry the euclidean metric, $\mathbb{R}$ the standard metric, and subsets the subspace metric; continuity is as in the entry on continuous maps between topological spaces. Open sets are as in the entry on open sets in metric spaces. The component functions $f_i$ are as in the entry on continuity of maps into $\mathbb{R}^m$, and the partial derivatives $\partial_j g(x)$, $\partial_j f(x)$, the phrase "$\partial_j g(x)$ exists" and the function $\partial_j g : U \to \mathbb{R}$ are as in the entry on partial and directional derivatives. Continuous differentiability is as in the entry on continuously differentiable maps, and second-order partial derivatives and twice continuous differentiability are as in the entry on second-order partial derivatives. "The set of all maps from $U$ to $\mathbb{R}$" is as in the entry on pointwise convergence, and the power set $\mathscr{P}$ is as in the entry on power sets. Below, $U$ is an open subset of $\mathbb{R}^n$ and $k$ is an integer with $k \ge 0$.

**$k$ times continuously differentiable.** For a function $g : U \to \mathbb{R}$, being **$k$ times continuously differentiable** is defined by recursion on $k$ as follows.

- $g$ is $0$ times continuously differentiable exactly when $g$ is continuous.
- $g$ is $k + 1$ times continuously differentiable exactly when all three of the following hold. (a) $g$ is continuous. (b) For every $j \in \{1, \dots, n\}$, $\partial_j g$ exists at every point of $U$. (c) For every $j \in \{1, \dots, n\}$, the function $\partial_j g : U \to \mathbb{R}$ is $k$ times continuously differentiable.

This recursion is set up as follows. Let $\mathcal{F}_U$ be the set of all maps from $U$ to $\mathbb{R}$ (a name used only in this entry). For each subset $\mathcal{A}$ of $\mathcal{F}_U$, the set $\Psi(\mathcal{A})$ of all $g \in \mathcal{F}_U$ satisfying (a) and (b) and $\partial_j g \in \mathcal{A}$ for every $j$ is determined. By (1) of the recursion theorem there is a function $\mathbb{N} \times \mathscr{P}(\mathcal{F}_U) \to \mathscr{P}(\mathcal{F}_U)$ whose value at $(j, \mathcal{A})$ is $\Psi(\mathcal{A})$, and by the recursion theorem there is exactly one function $\mathcal{S} : \mathbb{N} \to \mathscr{P}(\mathcal{F}_U)$ such that $\mathcal{S}(1)$ is the set of all continuous $g \in \mathcal{F}_U$ and $\mathcal{S}(j + 1) = \Psi(\mathcal{S}(j))$ for every natural number $j$. "$g$ is $k$ times continuously differentiable" means $g \in \mathcal{S}(k + 1)$, and the two lines above state exactly $\mathcal{S}(1)$ and $\mathcal{S}(k + 2) = \Psi(\mathcal{S}(k + 1))$.

**Maps.** A map $f : U \to \mathbb{R}^m$ is **$k$ times continuously differentiable** exactly when every component function $f_i : U \to \mathbb{R}$, $i \in \{1, \dots, m\}$, is $k$ times continuously differentiable. For $g : U \to \mathbb{R}$, the only component function of the map $ge_1 : U \to \mathbb{R}^1$ with value $g(x)e_1$ at $x$ is $g$, so $ge_1$ is $k$ times continuously differentiable exactly when $g$ is.

The following hold. Below, $g : U \to \mathbb{R}$ and $f : U \to \mathbb{R}^m$.

1. (Agreement with low orders)
   - (i) $g$ is $0$ times continuously differentiable exactly when $g$ is continuous, and $f$ is $0$ times continuously differentiable exactly when $f$ is continuous.
   - (ii) $g$ is $1$ time continuously differentiable exactly when $g$ is continuously differentiable, and $f$ is $1$ time continuously differentiable exactly when $f$ is continuously differentiable.
   - (iii) $g$ is $2$ times continuously differentiable exactly when $g$ is twice continuously differentiable.
2. (One order at a time)
   - (i) $g$ is $k + 1$ times continuously differentiable exactly when $g$ is continuously differentiable and for every $j \in \{1, \dots, n\}$ the function $\partial_j g : U \to \mathbb{R}$ is $k$ times continuously differentiable. $f$ is $k + 1$ times continuously differentiable exactly when $f$ is continuously differentiable and for every $j$ the function $\partial_j f : U \to \mathbb{R}^m$ is $k$ times continuously differentiable. (If $g$ or $f$ is continuously differentiable, these partial derivatives exist at every point of $U$ by (1) of the entry on continuously differentiable maps.)
   - (ii) If $g$ is $k + 1$ times continuously differentiable, then it is $k$ times continuously differentiable. Hence if $g$ is $k$ times continuously differentiable and $r$ is an integer with $0 \le r \le k$, then $g$ is $r$ times continuously differentiable. The same holds for $f$.
   - (iii) A $k$ times continuously differentiable $g$ or $f$ is continuous. If $k \ge 1$, a $k$ times continuously differentiable $g$ or $f$ is continuously differentiable.
3. (Restriction) If $W \subseteq U$ is open and $g$ is $k$ times continuously differentiable, then the restriction $g|_W : W \to \mathbb{R}$ is $k$ times continuously differentiable. The same holds for $f$.
4. (One variable) Let $I$ be an interval that is an open subset of $\mathbb{R}$. The transported set $U_I = \{te_1 : t \in I\} \subseteq \mathbb{R}^1$ and, for a real function $u : I \to \mathbb{R}$, the transported function $\hat{u} : U_I \to \mathbb{R}$ are as in the entry on one-variable derivatives and total derivatives; "$k$ times differentiable" and the $k$th derivative $u^{(k)}$ are as in the entry on higher derivatives, and continuous functions are as in the entry on continuous functions. Then $\hat{u}$ is $k$ times continuously differentiable exactly when $u$ is $k$ times differentiable and $u^{(k)}$ is a continuous function.
:::

## 직관

연속미분가능하다는 것은 편도함수가 모두 있고 연속이라는 것이었습니다. 그 편도함수들이 다시 연속미분가능하면 "두 번", 그 편도함수들의 편도함수가 또 연속미분가능하면 "세 번" 하는 식으로 층을 쌓아 올린 것이 $k$번 연속미분가능입니다. 정의는 이 층 쌓기를 그대로 적은 것입니다. (2)의 (i)에 의해 $k + 1$번은 "연속미분가능하고, 편도함수들이 $k$번"이므로, 한 층을 오를 때마다 편도함수를 한 번 더 하고 그 편도함수가 바로 아래 층의 조건을 만족하는지 봅니다.

이렇게 정하면 편도함수를 몇 번, 어떤 순서로 했는지 편미분하는 변수의 번호를 차례로 늘어놓지 않아도 되고, 무엇을 증명하든 "$k$에 대한 귀납"이 정의의 모양과 꼭 맞습니다. $0$번은 연속이라는 것으로 두었는데, 이렇게 하면 귀납의 바탕이 가장 단순해지고 "행렬식이 연속이다" 같은 사실도 같은 틀에 들어옵니다.

이 사이트에는 이미 "연속미분가능"과 "두 번 연속미분가능"이 있습니다. (1)은 그 둘이 각각 $1$번, $2$번 연속미분가능과 같다는 것을, (4)는 한 변수에서 고계 도함수로 말한 것과 같다는 것을 보여서, 같은 말이 두 가지로 정의된 것이 아님을 확인합니다.

## 성질의 증명

:::proof
"연속미분 (n)"은 [[continuously-differentiable-map|연속미분가능한 사상]]의 번호, "편도함수 (n)"은 [[partial-derivative|편도함수와 방향 미분계수]]의 번호, "성분 연속 (n)"은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 번호, "고계 (n)"은 [[higher-derivative|고계 도함수]]의 번호, "옮김 (n)"은 [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 번호이다.

**먼저 둘.** (ㄱ) $k$번 연속미분가능한 $g$는 연속이다: $k = 0$이면 정의 그대로이고, $k \ge 1$이면 정의의 (가)이다. (ㄴ) $x \in U$에서 $\partial_j f(x)$가 있는 것은 정확히 모든 $i$에서 $\partial_j f_i(x)$가 있을 때이고, 이때 $\partial_j f(x)$의 $i$에서의 값은 $\partial_j f_i(x)$이다(편도함수 항목의 $\mathbb{R}^m$ 값 사상의 정의). 따라서 $\partial_j f$가 $U$의 모든 점에서 있으면 함수 $\partial_j f : U \to \mathbb{R}^m$의 $i$번째 성분 함수는 $\partial_j f_i$이다.

**(1)의 (i).** $g$에 대해서는 정의 그대로이다. $f$가 $0$번 연속미분가능한 것은 정의에 의해 정확히 모든 $f_i$가 연속일 때이고, 성분 연속 (1)에 의해 이것은 정확히 $f$가 연속일 때이다.

**(2)의 (i).** $g$에 대하여. $g$가 $k + 1$번 연속미분가능하다고 하자. 정의의 (나)에 의해 모든 $\partial_j g$가 $U$의 모든 점에서 있고, (다)와 (ㄱ)에 의해 함수 $\partial_j g$는 $k$번 연속미분가능하며 연속이다. 연속미분 (1)의 실숫값 함수의 문장에 의해 $g$는 연속미분가능하다. 거꾸로 $g$가 연속미분가능하고 모든 $\partial_j g$가 $k$번 연속미분가능하다고 하자. 연속미분 (3)에 의해 $g$는 연속이고, 연속미분 (1)에 의해 모든 $\partial_j g$가 $U$의 모든 점에서 있으므로 정의의 (가), (나), (다)가 성립한다.

$f$에 대하여. 정의에 의해 $f$가 $k + 1$번 연속미분가능한 것은 정확히 모든 $f_i$가 $k + 1$번 연속미분가능할 때이고, 앞 문단에 의해 이것은 정확히 모든 $f_i$가 연속미분가능하고 모든 $i$, $j$에서 $\partial_j f_i$가 $k$번 연속미분가능할 때이다. 연속미분 (2)에 의해 모든 $f_i$가 연속미분가능한 것은 정확히 $f$가 연속미분가능할 때이다. 이때 연속미분 (1)에 의해 모든 $\partial_j f$가 $U$의 모든 점에서 있고, (ㄴ)에 의해 $\partial_j f$의 성분 함수는 $\partial_j f_1, \dots, \partial_j f_m$이므로, 정의에 의해 $\partial_j f$가 $k$번 연속미분가능한 것은 정확히 모든 $\partial_j f_i$가 그럴 때이다.

**(1)의 (ii).** $g$에 대하여. (2)의 (i)을 $k = 0$에 쓰면, $g$가 $1$번 연속미분가능한 것은 정확히 $g$가 연속미분가능하고 모든 $\partial_j g$가 연속일 때이다((1)의 (i)). 연속미분 (1)의 실숫값 함수의 문장에 의해 연속미분가능한 $g$의 $\partial_j g$는 모두 연속이므로, 이것은 정확히 $g$가 연속미분가능할 때이다. $f$에 대하여. 정의에 의해 $f$가 $1$번 연속미분가능한 것은 정확히 모든 $f_i$가 그럴 때이고, 앞의 것에 의해 정확히 모든 $f_i$가 연속미분가능할 때이며, 연속미분 (2)에 의해 정확히 $f$가 연속미분가능할 때이다.

**(1)의 (iii).** 정의를 두 번 펼치면, $g$가 $2$번 연속미분가능한 것은 정확히 $g$가 연속이고, 모든 $j$에서 $\partial_j g$가 $U$의 모든 점에서 있으며, 모든 $j$에서 함수 $\partial_j g : U \to \mathbb{R}$가 $1$번 연속미분가능할 때이다. 다시 정의와 (1)의 (i)에 의해 $\partial_j g$가 $1$번 연속미분가능한 것은 정확히 $\partial_j g$가 연속이고, 모든 $q$에서 함수 $\partial_j g : U \to \mathbb{R}$의 $q$번째 편도함수가 $U$의 모든 점에서 있으며, 그 편도함수가 연속일 때이다. [[second-partial-derivatives|이계 편도함수]]의 정의를 $V = U$로 쓰면 이 편도함수의 $x$에서의 값은 $\partial_q \partial_j g(x)$이고, 그 항목의 (1)에 의해 "$\partial_q \partial_j g(x)$가 있다"는 정확히 $V = U$로 잡은 이 편도함수가 $x$에서 있다는 것이다. 따라서 위의 조건을 모두 모은 것은 그 항목의 "두 번 연속미분가능"의 정의(모든 $\partial_j g$와 $\partial_q \partial_j g$가 $U$의 모든 점에서 있고, $g$와 모든 $\partial_j g$, 모든 $\partial_q \partial_j g$가 연속)와 글자 그대로 같다.

**(2)의 (ii).** $g$에 대한 첫 문장을 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. 귀납할 명제는 "모든 열린집합 $U$와 모든 $g : U \to \mathbb{R}$에서, $g$가 $k + 1$번 연속미분가능하면 $k$번 연속미분가능하다"이다. $k = 0$: (ㄱ)에 의해 $g$는 연속이므로 $0$번 연속미분가능하다. $k$에서 $k + 1$로: $g$가 $k + 2$번 연속미분가능하면 정의에 의해 $g$는 연속이고 모든 $\partial_j g$가 $U$의 모든 점에서 있으며 모든 $\partial_j g$가 $k + 1$번 연속미분가능하다. 귀납 가정을 $\partial_j g$에 쓰면 $\partial_j g$는 $k$번 연속미분가능하므로, 정의에 의해 $g$는 $k + 1$번 연속미분가능하다. 둘째 문장은 첫 문장을 $k - 1, k - 2, \dots, r$에 차례로 쓴 것이다(곧 $k - r$에 대한 귀납이다). $f$는 성분 $f_i$마다 쓴다.

**(2)의 (iii).** $g$가 연속이라는 것은 (ㄱ)이고, $f$는 모든 $f_i$가 연속이므로 성분 연속 (1)에 의해 연속이다. $k \ge 1$이면 (2)의 (ii)에 의해 $g$, $f$는 $1$번 연속미분가능하고, (1)의 (ii)에 의해 연속미분가능하다.

**(3).** "모든 열린집합 $U$, $W \subseteq U$인 모든 열린집합 $W$와 모든 $k$번 연속미분가능한 $g : U \to \mathbb{R}$에서 $g|_W$가 $k$번 연속미분가능하다"를 $k$에 대한 귀납으로 보인다. $g|_W$의 연속: $x \in W$와 양수 $\varepsilon$에 대하여, $g$가 $x$에서 연속이므로 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)의 (c)에 의해 $\lVert y - x \rVert < \delta$인 모든 $y \in U$에서 $|g(y) - g(x)| < \varepsilon$인 양수 $\delta$가 있다. $W \subseteq U$이므로 이 $\delta$는 $\lVert y - x \rVert < \delta$인 모든 $y \in W$에서도 통한다. 같은 (1)에 의해 $g|_W$는 $x$에서 연속이다. 이로써 $k = 0$이 된다. $k$에서 $k + 1$로: $g$가 $k + 1$번 연속미분가능하면 $g|_W$는 앞에서 본 대로 연속이다. $x \in W$이면 편도함수 (1)의 (iii)을 열린집합 $W \ni x$에 쓰면 $\partial_j(g|_W)(x)$가 있고 $\partial_j g(x)$와 같다. 곧 함수 $\partial_j(g|_W)$는 $\partial_j g$를 $W$로 제한한 함수이고, 귀납 가정을 $k$번 연속미분가능한 $\partial_j g$에 쓰면 $k$번 연속미분가능하다. 정의에 의해 $g|_W$는 $k + 1$번 연속미분가능하다. $f$는 $f|_W$의 $i$번째 성분 함수가 $f_i|_W$이므로 성분마다 쓴다.

**(4).** $\kappa(t) = te_1$로 정한 $\kappa : I \to U_I$를 생각한다. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 모든 $t, s \in I$에서 $\lVert \kappa(t) - \kappa(s) \rVert = |t - s|$이고, $U_I$의 정의에 의해 $\kappa$는 $U_I$ 위로의 함수이며 거리를 보존하므로 단사이다. 따라서 $\kappa$는 부분공간 거리를 준 $I$에서 $U_I$로의 거리를 보존하는 전단사이고, 옮김 (1)의 (ii)에 의해 $\hat{u} \circ \kappa = u$이다. 그 항목의 (1)의 (vi)에 의해 $\hat{u}$가 연속인 것은 정확히 $u : I \to \mathbb{R}$가 위상의 뜻으로 연속일 때이고, [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 이것은 정확히 $u$가 연속함수일 때이다. 이것을 (ㄷ)이라 부른다.

이제 "모든 $u : I \to \mathbb{R}$에서 $\hat{u}$가 $k$번 연속미분가능한 것은 정확히 $u$가 $k$번 미분가능하고 $u^{(k)}$가 연속함수일 때이다"를 $k$에 대한 귀납으로 보인다. $k = 0$: 고계 (1)에 의해 $u^{(0)} = u$이고, 고계 항목의 정의에 의해 $u$는 언제나 $0$번 미분가능하다. 따라서 오른쪽은 "$u$가 연속함수"이고, (1)의 (i)과 (ㄷ)에 의해 왼쪽과 같다.

$k$에서 $k + 1$로. 먼저 둘을 본다. (ㄹ) $u$가 $t \in I$에서 미분가능하면 옮김 (3)에 의해 $\hat{u}$는 $te_1$에서 미분가능하고 그 벡터는 $u'(t)e_1$이므로, [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $\partial_1 \hat{u}(te_1)$가 있고 $u'(t)$와 같다. (ㅁ) $\partial_1 \hat{u}(te_1)$가 있으면, 편도함수 (2)를 $g = \hat{u}$, $a = 0_{\mathbb{R}^1}$, $w = e_1$과 구간 $I$에 쓴다(모든 $\tau \in I$에서 $0_{\mathbb{R}^1} + \tau e_1 = \tau e_1 \in U_I$이다). 그 실함수 $\varphi(\tau) = \hat{u}(\tau e_1)$은 옮김 (1)의 (ii)에 의해 $u$이므로, $u$는 $t$에서 미분가능하고 $u'(t) = \partial_1 \hat{u}(te_1)$이다. (ㄹ)과 (ㅁ)에 의해 $u$가 미분가능한 함수인 것은 정확히 $\partial_1 \hat{u}$가 $U_I$의 모든 점에서 있을 때이고, 이때 함수 $\partial_1 \hat{u}$는 도함수 $u'$을 옮긴 함수 $\widehat{u'}$이다($n = 1$이므로 편도함수는 $\partial_1$ 하나뿐이다).

($\Rightarrow$) $\hat{u}$가 $k + 1$번 연속미분가능하다고 하자. 정의에 의해 $\hat{u}$는 연속이고 $\partial_1 \hat{u}$가 $U_I$의 모든 점에서 있으며 $\partial_1 \hat{u}$는 $k$번 연속미분가능하다. 앞 문단에 의해 $u$는 미분가능한 함수이고 $\widehat{u'} = \partial_1 \hat{u}$는 $k$번 연속미분가능하므로, 귀납 가정을 $u'$에 쓰면 $u'$은 $k$번 미분가능하고 $(u')^{(k)}$는 연속함수이다. 고계 (4)에 의해 $u$는 $k + 1$번 미분가능하고 $u^{(k+1)} = (u')^{(k)}$는 연속함수이다.

($\Leftarrow$) $u$가 $k + 1$번 미분가능하고 $u^{(k+1)}$이 연속함수라 하자. 고계 (2)에 의해 $u$는 $1$번 미분가능하고, 고계 (1)에 의해 미분가능한 함수이다. 고계 (7)에 의해 $u$는 연속함수이므로 (ㄷ)에 의해 $\hat{u}$는 연속이다. 앞 문단에 의해 $\partial_1 \hat{u}$는 $U_I$의 모든 점에서 있고 $\widehat{u'}$과 같다. 고계 (4)에 의해 $u'$은 $k$번 미분가능하고 $(u')^{(k)} = u^{(k+1)}$은 연속함수이므로, 귀납 가정에 의해 $\widehat{u'}$은 $k$번 연속미분가능하다. 정의에 의해 $\hat{u}$는 $k + 1$번 연속미분가능하다.
:::

## 예시와 반례

:::example[좌표의 곱 $x_1 x_2$]
$g(x) = x_1 x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$는 $0$ 이상인 모든 정수 $k$에서 $k$번 연속미분가능합니다. 정의를 아래에서부터 쌓아 올리면 됩니다.

먼저 상수함수 $c : \mathbb{R}^2 \to \mathbb{R}$는 모든 $k$에서 $k$번 연속미분가능합니다. $k$에 대한 귀납으로 봅니다. 상수함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 연속이므로 $0$번입니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (i)에 의해 모든 점에서 $\partial_j c = 0$이므로 $\partial_j c$는 다시 상수함수이고, 귀납 가정에 의해 $k$번 연속미분가능하므로 $c$는 $k + 1$번 연속미분가능합니다.

다음으로 $x$에서의 값이 $x_1$, $x_2$인 두 좌표 함수도 모든 $k$에서 $k$번 연속미분가능합니다. 둘은 ℝᵐ 값 함수의 연속의 (4)의 (i)에 의해 연속이고, 편도함수와 방향 미분계수의 (6)의 (ii)에 의해 편도함수가 모든 점에서 있으며 그 값은 늘 $0$이거나 늘 $1$인 상수함수입니다. 앞 문단에 의해 그 편도함수들은 모든 $k$에서 $k$번 연속미분가능하므로, 정의에 의해 좌표 함수는 모든 $k$에서 $k + 1$번 연속미분가능합니다.

끝으로 $g$는 ℝᵐ 값 함수의 연속의 (2)에 의해 연속이고, 편도함수와 방향 미분계수의 (5)의 곱의 규칙과 (6)의 (ii)에 의해 모든 점에서 $\partial_1 g(x) = 1 \cdot x_2 + x_1 \cdot 0 = x_2$, $\partial_2 g(x) = 0 \cdot x_2 + x_1 \cdot 1 = x_1$입니다. 곧 $\partial_1 g$와 $\partial_2 g$는 좌표 함수이고 모든 $k$에서 $k$번 연속미분가능하므로, 정의에 의해 $g$는 모든 $k$에서 $k + 1$번 연속미분가능합니다. $0$번은 $g$가 연속이라는 것입니다.
:::

:::counterexample[한 번이지만 두 번은 아닌 $t\lvert t \rvert$를 옮긴 함수]
$u(t) = t\lvert t \rvert$로 정한 $u : \mathbb{R} \to \mathbb{R}$와 $I = \mathbb{R}$을 봅니다($\mathbb{R}$은 [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 (1)의 (iii)에 의해 열린집합인 구간입니다). 옮긴 함수 $\hat{u} : \mathbb{R}^1 \to \mathbb{R}$는 $1$번 연속미분가능하지만 $2$번 연속미분가능하지 않습니다.

$u$는 미분가능한 함수이고 모든 $t$에서 $u'(t) = 2\lvert t \rvert$입니다. $s(t) = \lvert t \rvert$라 하면 [[derivative|미분계수와 도함수]]의 (3)에 의해 $s$는 $0$이 아닌 점에서 미분가능하고 $t > 0$이면 $s'(t) = 1$, $t < 0$이면 $s'(t) = -1$입니다. 항등함수는 미분계수와 도함수의 (1)에 의해 모든 점에서 미분계수가 $1$이고, $u$는 항등함수와 $s$의 곱이므로 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)에 의해 $t > 0$이면 $u'(t) = 1 \cdot t + t \cdot 1 = 2t = 2\lvert t \rvert$, $t < 0$이면 $u'(t) = \lvert t \rvert + t \cdot (-1) = -2t = 2\lvert t \rvert$입니다([[absolute-value|절댓값]]의 (1)). $t = 0$에서는 차분몫이 $x \ne 0$에서 $u(x) x^{-1} = \lvert x \rvert$이고, $\lvert x \rvert < \varepsilon$이면 $\bigl|\,\lvert x \rvert - 0\,\bigr| < \varepsilon$이므로 [[limit-of-a-function|함수의 극한]]의 정의($\delta = \varepsilon$)에 의해 차분몫은 $0$에서 $0$으로 수렴합니다. 곧 $u'(0) = 0 = 2\lvert 0 \rvert$입니다.

$u'$은 연속함수입니다. [[triangle-inequality|삼각부등식]]의 (2)와 [[absolute-value|절댓값]]의 (4)에 의해 $\bigl|2\lvert x \rvert - 2\lvert c \rvert\bigr| \le 2\lvert x - c \rvert$이므로, $\delta = \varepsilon/2$로 두면 [[continuous-function|연속함수]]의 정의가 성립합니다. 따라서 [[higher-derivative|고계 도함수]]의 (1)에 의해 $u$는 $1$번 미분가능하고 $u^{(1)} = u'$은 연속함수이며, (4)에 의해 $\hat{u}$는 $1$번 연속미분가능합니다.

$u$는 $2$번 미분가능하지 않습니다. 그렇다면 고계 도함수의 (1)에 의해 $u' = 2s$가 미분가능한 함수일 텐데, 그러면 미분의 선형성과 곱·몫의 법칙의 (1)에 의해 $s = 2^{-1}(2s)$가 $0$에서 미분가능해야 하고, 이것은 미분계수와 도함수의 (3)과 어긋납니다. 따라서 (4)에 의해 $\hat{u}$는 $2$번 연속미분가능하지 않습니다. 이 예로 "$k + 1$번이면 $k$번"((2)의 (ii))의 거꾸로가 일반으로는 성립하지 않는다는 것을 봅니다.
:::

## 확인 질문

:::check[$\mathbb{R}^n$ 위에서 $x$에서의 값이 $\lVert x \rVert$인 노름 함수는 0번 연속미분가능한가, 1번 연속미분가능한가?]
$0$번 연속미분가능하지만 $1$번 연속미분가능하지 않습니다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 노름 함수는 연속이므로 (1)의 (i)에 의해 $0$번 연속미분가능합니다. [[total-derivative-examples|전미분의 예]]의 (3)에 의해 원점에서 미분가능하지 않으므로 연속미분가능하지 않고, (1)의 (ii)에 의해 $1$번 연속미분가능하지 않습니다.
:::

:::check[$g : U \to \mathbb{R}$가 3번 연속미분가능하면 함수 $\partial_1 g$는 몇 번 연속미분가능하다고 말할 수 있는가?]
$2$번입니다. 정의의 $k + 1 = 3$인 경우의 (다)에 의해 $\partial_1 g : U \to \mathbb{R}$는 $2$번 연속미분가능합니다. (2)의 (ii)에 의해 $1$번, $0$번 연속미분가능하기도 합니다.
:::
