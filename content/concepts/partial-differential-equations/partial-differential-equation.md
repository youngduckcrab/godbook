---
title: 편미분방정식과 고전적 해
title_en: Partial Differential Equations and Classical Solutions
aliases: [편미분방정식, 고전적 해, 편미분방정식의 중첩의 원리, 열방정식, 파동방정식, 푸아송 방정식, 편도함수의 목록, partial differential equation, PDE, classical solution, heat equation, wave equation, Poisson equation]
kind: definition
field: partial-differential-equations
msc: ["35A09", "35A01"]
level: undergrad
summary: "편미분방정식을 편도함수의 유한한 목록과 그 값들 사이의 관계로 정하고, 목록의 편도함수가 열린집합의 모든 점에서 있고 연속이며 관계를 만족하는 함수를 고전적 해라 한다. 선형 방정식의 중첩의 원리와 해의 국소성을 보이고, 열방정식, 파동방정식, 라플라스 방정식, 푸아송 방정식의 해의 뜻을 정한다."
requires: [function, image-and-preimage, finite-set, real-number-arithmetic, mathematical-induction, family-of-sets, derivative, euclidean-metric-on-rn, power-of-a-real-number, exponential-function, absolute-value, metric-space-examples, continuous-map, partial-derivative, second-partial-derivatives, k-times-continuously-differentiable, open-set-in-metric-space, real-function-space, sum-over-a-finite-set, vector-fields-and-forms, mean-value-property-of-harmonic-functions, continuity-of-maps-into-rn, subspace-and-continuity, continuously-differentiable-map, derivatives-of-cosine-and-sine]
sources:
  - ref: lebl-diffyqs
    loc: "0.3절 Classification of differential equations (p.17–19); 4.6절 PDEs, separation of variables, and the heat equation, 첫머리와 4.6.1 소절 (p.232–233), 4.6.2 소절의 첫 문단 (p.233), Exercise 4.6.1 (p.234)"
    checked: original
    note: "출처는 편미분방정식을 여러 변수의 편도함수에 기대는 방정식이라 하고(p.17), 방정식의 계수(order)를 나오는 가장 높은 도함수의 계수로, 선형과 비선형을 미지함수와 그 도함수가 일차로만 나오는지로 정한다(p.17–18). 버거스 방정식은 오른쪽에 ν𝜕²y/𝜕x² 이 있는 꼴로 비선형 방정식의 예에 나온다(p.18). 반례 '버거스 방정식의 해를 두 배 한 함수'의 방정식은 그 식에서 오른쪽이 0 인 것이다. p.232 는 열방정식을 상수 k > 0 과 함께 적고, 초기조건과 경계조건을 함께 side conditions 라 부른다. 해 u₁, u₂ 와 상수 c₁, c₂ 에 대하여 c₁u₁ + c₂u₂ 도 해라는 중첩의 원리는 p.233 이 열방정식에 대하여 적고, 그 확인이 Exercise 4.6.1 이다. p.234 는 값이 0 인 경계조건도 중첩으로 지켜진다고 적는다. 이 항목의 (3)은 이것을 아무 선형 방정식에 대하여 진술한다."
  - ref: dionne-partial-differential-equations
    loc: "Distributions and Strong Solutions 장, Introduction 절, distributions.tex:6–14, 79–81; Heat Equation 장 첫머리, heat.tex:1–13, 66–67; Shock Waves 장, Existence, Uniqueness and Asymptotic Behaviour of Solutions 절의 예, shock_waves.tex:566–572; Wave Equation in One-Dimension 장 첫머리, wave_equ.tex:1–8; Laplace Equation 장 첫머리, laplace.tex:1–13"
    checked: original
    note: "출처는 선형 편미분방정식 Lu = Σa_α(x)D^αu = f 의 classical solution 을 이 식을 만족하는 Cᵐ 함수로 정한다(distributions.tex:79–81). m 은 방정식에 나오는 다중지표의 길이의 상한이다. 이 항목은 길이가 m 이하인 모든 편도함수 대신 목록에 든 편도함수만 요구한다. 길이가 r 이하인 번호 열 전체를 목록으로 잡으면 (1)의 (iii)에 의해 출처의 조건과 같은 꼴이 되고, 파동방정식과 라플라스 방정식은 그렇게 정했다. 출처는 열방정식을 ℝⁿ 의 열린집합 Ω 위에서 𝜕u/𝜕t − c²Δu = 0 으로, 파동방정식을 𝜕²u/𝜕t² − c²𝜕²u/𝜕x² = 0 으로, 라플라스 방정식을 Δu = 0 으로 적고, 파동방정식의 상수 c 를 (propagation) speed 라 부른다. 이 항목의 열방정식은 공간 변수가 하나이고 상수를 k 로 쓴 것이다. heat.tex:66–67 은 열방정식의 해의 일차결합이 해라고 적는다. (3)이 이것을 넓힌 것이다. 반례 '버거스 방정식의 해를 두 배 한 함수'의 u = x/(1 + t) 는 shock_waves.tex:566–572 의 팽창파의 가운데 조각 x/y(y 가 시각이다)에서 시각을 1 만큼 옮긴 것이다."
  - ref: trench-differential-equations-bvp
    loc: "The Heat Equation 절, Definition 12.1.1 과 그 다음 문단, book/chapters/12/12.1.tex:125–153"
    checked: original
    note: "출처는 급수로 적은 formal solution 이 문제의 요구를 모두 만족할 때 그것을 actual solution 이라 부른다. 이 항목은 해라는 말을 고전적 해의 뜻으로만 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, $\mathbb{R}$에는 보통 거리를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 편도함수 $\partial_j$와 "$\partial_j g(p)$가 있다"는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 이계 편도함수와 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $r$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. 아래에서 $G$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 $u : G \to \mathbb{R}$는 함수이다.

**번호 열과 편도함수.** $r$이 $0$ 이상인 정수이고 $i_1, \dots, i_r \in \{1, \dots, n\}$일 때 유한 열 $\alpha = (i_1, \dots, i_r)$를 길이가 $r$인 **번호 열**이라 한다. 길이가 $0$인 번호 열은 $\emptyset$으로 쓴다. $s \in \{0, \dots, r\}$일 때 뒤의 $s$개로 된 번호 열 $(i_{r-s+1}, \dots, i_r)$를 $\alpha$의 **꼬리**라 한다. $\emptyset$과 $\alpha$도 $\alpha$의 꼬리이다.

$\partial_\alpha u$가 $G$에서 **있다**는 것은 정확히 다음을 만족하는 함수 $u_0, u_1, \dots, u_r : G \to \mathbb{R}$가 있을 때이다: $u_r = u$이고, 모든 $s \in \{1, \dots, r\}$에서 $G$의 모든 점에서 $\partial_{i_s} u_s$가 있으며 $u_{s-1} = \partial_{i_s} u_s$이다. 이런 함수들은 $u_r$, $u_{r-1}$, …의 차례로 하나씩 정해진다. 이때 $u_0$을 $\partial_\alpha u$로 쓴다. 곧
$$
\partial_\alpha u = \partial_{i_1}\bigl(\partial_{i_2}(\cdots(\partial_{i_r} u)\cdots)\bigr)
$$
이고, 뒤의 번호부터 편미분한다. $\partial_\emptyset u$는 언제나 있고 $u$ 자신이다.

**편도함수의 목록.** 번호 열로 된 공집합이 아닌 유한집합 $\mathcal{A}$가, 원소의 모든 꼬리를 원소로 가지면 $\mathcal{A}$를 **편도함수의 목록**이라 한다. 그러면 $\emptyset \in \mathcal{A}$이다. $u$가 $G$에서 $\mathcal{A}$**의 편도함수를 연속으로 갖는다**는 것은 정확히 모든 $\alpha \in \mathcal{A}$에서 $\partial_\alpha u$가 $G$에서 있고 $\partial_\alpha u : G \to \mathbb{R}$가 연속일 때이다. $\emptyset \in \mathcal{A}$이므로 이때 $u$는 연속이다. $r$이 $0$ 이상인 정수일 때 길이가 $r$ 이하인 번호 열 전체의 집합을 $\mathcal{A}^{\le r}$로 쓴다. 이것은 편도함수의 목록이다.

**편미분방정식과 고전적 해.** $\mathcal{A}$가 편도함수의 목록이고 $\Phi : G \times \mathbb{R}^{\mathcal{A}} \to \mathbb{R}$가 함수일 때([[real-function-space|실숫값 함수의 공간]]에서처럼 $\mathbb{R}^{\mathcal{A}}$는 $\mathcal{A}$에서 $\mathbb{R}$로의 함수 전체의 집합이다), 순서쌍 $(\mathcal{A}, \Phi)$를 $G$ 위의 **편미분방정식**(partial differential equation)이라 한다. $u$가 이 방정식의 $G$에서의 **고전적 해**(classical solution), 줄여서 **해**라는 것은 정확히 $u$가 $G$에서 $\mathcal{A}$의 편도함수를 연속으로 갖고, $G$의 모든 점 $x$에서
$$
\Phi\bigl(x, (\partial_\alpha u(x))_{\alpha \in \mathcal{A}}\bigr) = 0
$$
일 때이다. 여기서 $(\partial_\alpha u(x))_{\alpha \in \mathcal{A}}$는 $\alpha$에서의 값이 $\partial_\alpha u(x)$인 $\mathbb{R}^{\mathcal{A}}$의 원소이다. $\mathcal{A}$의 번호 열의 길이 가운데 가장 큰 것이 $r$이면 $r$**계** 방정식이라 한다. 방정식은 보통 이 관계를 식으로 적는다. 목록을 따로 밝히지 않으면, 식에 나오는 편도함수의 번호 열과 $\emptyset$, 그리고 그것들의 꼬리를 모두 모은 것이 목록이다.

**선형 방정식.** $\mathcal{A}$가 편도함수의 목록이고 $\alpha \in \mathcal{A}$마다 연속함수 $c_\alpha : G \to \mathbb{R}$가 정해져 있다고 하자. $u$가 $G$에서 $\mathcal{A}$의 편도함수를 연속으로 가질 때, $x \in G$에서의 값이
$$
Lu(x) = \sum_{\alpha \in \mathcal{A}} c_\alpha(x)\,\partial_\alpha u(x)
$$
인 함수 $Lu : G \to \mathbb{R}$가 정해진다. 오른쪽은 [[sum-over-a-finite-set|유한집합 위의 합]]이다. $L$을 $G$ 위의 **선형 미분 연산자**라 하고, 함수 $f : G \to \mathbb{R}$에 대하여 $Lu = f$ 꼴의 방정식(목록은 $\mathcal{A}$)을 **선형** 편미분방정식이라 한다. $f$가 영함수이면 **동차**, 아니면 **비동차**라 한다.

**경계까지 연속인 해.** $G \subseteq E \subseteq \mathbb{R}^n$이고 $u : E \to \mathbb{R}$라 하자. $u$가 $E$에서 연속이고 $G$에서 어떤 방정식의 해라는 것은 $u : E \to \mathbb{R}$가 연속이고 $u|_G$가 그 방정식의 $G$에서의 해라는 뜻이다. **초기조건**과 **경계조건**은 $G$에 들지 않는 $E$의 점에서 $u$가 만족할 조건을 가리키는 말이고, 문제마다 적는다. 그 점들에서는 방정식을 요구하지 않는다.

다음이 성립한다.

1. (번호 열과 앞의 말)
   - (i) (짧은 번호 열) $j, \ell, m \in \{1, \dots, n\}$이라 하자. $\partial_{(j)} u$가 $G$에서 있는 것은 정확히 $G$의 모든 점에서 $\partial_j u$가 있을 때이고, 이때 $\partial_{(j)} u = \partial_j u$이다. $\partial_{(m, \ell)} u$가 $G$에서 있는 것은 정확히 $G$의 모든 점에서 $\partial_\ell u$와 $\partial_m \partial_\ell u$가 있을 때이고, 이때 $\partial_{(m, \ell)} u = \partial_m \partial_\ell u$이다.
   - (ii) (뒤에서 떼기) $r \ge 1$이고 $\alpha = (i_1, \dots, i_r)$, $\beta = (i_1, \dots, i_{r-1})$이라 하자. $\partial_\alpha u$가 $G$에서 있는 것은 정확히 $\partial_{i_r} u$가 $G$의 모든 점에서 있고 $\partial_\beta(\partial_{i_r} u)$가 $G$에서 있을 때이고, 이때 $\partial_\alpha u = \partial_\beta(\partial_{i_r} u)$이다.
   - (iii) ($r$번 연속미분가능) $0$ 이상인 정수 $r$에 대하여, $u$가 $G$에서 $\mathcal{A}^{\le r}$의 편도함수를 연속으로 갖는 것은 정확히 $u$가 $r$번 연속미분가능할 때이다. 특히 $r = 2$이면 두 번 연속미분가능할 때이다.
2. (선형성) $\mathcal{A}$가 편도함수의 목록이고 $u, v : G \to \mathbb{R}$가 $G$에서 $\mathcal{A}$의 편도함수를 연속으로 가지며 $a$, $b$가 실수라 하자. 그러면 $au + bv$도 그러하고, 모든 $\alpha \in \mathcal{A}$에서
   $$
   \partial_\alpha(au + bv) = a\,\partial_\alpha u + b\,\partial_\alpha v
   $$
   이다. $L$이 목록 $\mathcal{A}$를 갖는 $G$ 위의 선형 미분 연산자이면 $Lu$는 연속이고 $L(au + bv) = a\,Lu + b\,Lv$이다.
3. (**편미분방정식의 중첩의 원리**) $L$이 (2)와 같고 $f, f_1, \dots, f_N : G \to \mathbb{R}$가 함수, $a_1, \dots, a_N$이 실수라 하자($N$은 $0$ 이상인 정수).
   - (i) 모든 $k$에서 $u_k$가 $Lu_k = f_k$의 $G$에서의 해이면, $\sum_{k=1}^{N} a_ku_k$는 $Lu = \sum_{k=1}^{N} a_kf_k$의 $G$에서의 해이다. 특히 동차 방정식 $Lu = 0$의 해의 일차결합은 다시 해이고, 영함수는 언제나 $Lu = 0$의 해이다.
   - (ii) $w$가 $Lu = f$의 $G$에서의 해이면, $Lu = f$의 $G$에서의 해는 정확히 $Lv = 0$의 $G$에서의 해 $v$로 적은 $w + v$이다.
4. (국소성) $(\mathcal{A}, \Phi)$가 $G$ 위의 편미분방정식이라 하자. $H \subseteq G$가 열린집합이면 $\Phi$를 $H \times \mathbb{R}^{\mathcal{A}}$로 제한해 $H$ 위의 편미분방정식을 얻는다. 이것을 같은 방정식이라 부른다.
   - (i) (제한) $u$가 $G$에서 해이면 $u|_H$는 $H$에서 해이고, 모든 $\alpha \in \mathcal{A}$에서 $\partial_\alpha(u|_H) = (\partial_\alpha u)|_H$이다.
   - (ii) (붙이기) $\mathcal{G}$가 $\mathbb{R}^n$의 열린집합들의 집합이고 $\bigcup \mathcal{G} = G$라 하자. 모든 $H \in \mathcal{G}$에서 $u|_H$가 $H$에서 해이면 $u$는 $G$에서 해이다.
5. (네 방정식) 여기서 $n = 2$이고 $\mathbb{R}^2$의 점을 (i), (ii)에서는 $(x, t)$로 쓴다. $k$와 $c$는 양의 실수이고 $g : G \to \mathbb{R}$는 함수이다.
   - (i) **열방정식**(heat equation)은 $\partial_2 u = k\,\partial_1\partial_1 u$이고 그 목록은 $\{\emptyset, (1), (2), (1, 1)\}$이다. 곧 $u$가 $G$에서 해인 것은 정확히 $u$가 연속이고, $G$의 모든 점에서 $\partial_1 u$, $\partial_2 u$, $\partial_1\partial_1 u$가 있으며 $G$에서 연속이고, 방정식이 성립할 때이다. 이때 $u$는 연속미분가능하다. $k$를 말하지 않으면 $k = 1$이다. $\partial_2 u = k\,\partial_1\partial_1 u + g$의 목록도 같다.
   - (ii) **파동방정식**(wave equation)은 $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u$이고 그 목록은 $\mathcal{A}^{\le 2}$로 정한다. 곧 $u$가 $G$에서 해인 것은 정확히 $u$가 두 번 연속미분가능하고 방정식이 성립할 때이다. $c$를 **속도**라 한다. $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u + g$의 목록도 같다.
   - (iii) **푸아송 방정식**(Poisson equation)은 $\partial_1\partial_1 u + \partial_2\partial_2 u = g$이고 그 목록은 $\mathcal{A}^{\le 2}$로 정한다. 곧 $u$가 $G$에서 해인 것은 정확히 $u$가 두 번 연속미분가능하고 $G$에서 $\operatorname{lap} u = g$일 때이다($\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다). $g$가 영함수인 것이 라플라스 방정식이고, 그 해는 정확히 $G$ 위의 [[mean-value-property-of-harmonic-functions|조화함수]]이다.
:::

:::english
$n$ is a natural number, $G$ is an open set of $\mathbb{R}^n$, and $u : G \to \mathbb{R}$ is a function. Continuity, partial derivatives, second partial derivatives and "$r$ times continuously differentiable" are those of the corresponding entries.

**Index words and partial derivatives.** For an integer $r \ge 0$ and $i_1, \dots, i_r \in \{1, \dots, n\}$, the finite sequence $\alpha = (i_1, \dots, i_r)$ is an **index word** of length $r$; the word of length $0$ is written $\emptyset$. For $0 \le s \le r$ the word formed by the last $s$ entries of $\alpha$ is a **tail** of $\alpha$; $\emptyset$ and $\alpha$ are tails of $\alpha$. We say that $\partial_\alpha u$ **exists** on $G$ exactly when there are functions $u_0, \dots, u_r : G \to \mathbb{R}$ with $u_r = u$ such that, for every $1 \le s \le r$, $\partial_{i_s} u_s$ exists at every point of $G$ and $u_{s-1} = \partial_{i_s} u_s$. These functions are determined one after another, and we write $\partial_\alpha u = u_0$; the last index is differentiated first, and $\partial_\emptyset u = u$ always exists.

**Lists of partial derivatives.** A nonempty finite set $\mathcal{A}$ of index words that contains every tail of each of its elements is a **list of partial derivatives**; then $\emptyset \in \mathcal{A}$. The function $u$ **has the partial derivatives of $\mathcal{A}$ continuously** on $G$ exactly when, for every $\alpha \in \mathcal{A}$, $\partial_\alpha u$ exists on $G$ and is continuous; in particular $u$ is then continuous. The set of all index words of length at most $r$ is the list $\mathcal{A}^{\le r}$.

**Partial differential equations and classical solutions.** For a list $\mathcal{A}$ and a function $\Phi : G \times \mathbb{R}^{\mathcal{A}} \to \mathbb{R}$, the pair $(\mathcal{A}, \Phi)$ is a **partial differential equation** on $G$. The function $u$ is a **classical solution**, or simply a **solution**, on $G$ exactly when $u$ has the partial derivatives of $\mathcal{A}$ continuously on $G$ and $\Phi(x, (\partial_\alpha u(x))_{\alpha \in \mathcal{A}}) = 0$ for every $x \in G$; here $(\partial_\alpha u(x))_{\alpha \in \mathcal{A}}$ is the element of $\mathbb{R}^{\mathcal{A}}$ whose value at $\alpha$ is $\partial_\alpha u(x)$. If $r$ is the greatest length of a word in $\mathcal{A}$, the equation is of **order** $r$. When an equation is given by a formula and no list is specified, the list consists of $\emptyset$, the words of the partial derivatives occurring in the formula, and all their tails.

**Linear equations.** Given a list $\mathcal{A}$ and continuous functions $c_\alpha : G \to \mathbb{R}$ $(\alpha \in \mathcal{A})$, put $Lu(x) = \sum_{\alpha \in \mathcal{A}} c_\alpha(x)\,\partial_\alpha u(x)$ for $u$ having the partial derivatives of $\mathcal{A}$ continuously. $L$ is a **linear differential operator** on $G$, and an equation $Lu = f$ with $f : G \to \mathbb{R}$ (and list $\mathcal{A}$) is **linear**; it is **homogeneous** if $f$ is the zero function and **inhomogeneous** otherwise.

**Solutions continuous up to the boundary.** Let $G \subseteq E \subseteq \mathbb{R}^n$ and $u : E \to \mathbb{R}$. That $u$ is continuous on $E$ and a solution on $G$ means that $u : E \to \mathbb{R}$ is continuous and $u|_G$ is a solution on $G$. **Initial conditions** and **boundary conditions** are conditions on $u$ at points of $E$ outside $G$, stated in each problem; the equation is not required at those points.

The following hold.

1. (Index words and the earlier terms) (i) $\partial_{(j)} u$ exists on $G$ exactly when $\partial_j u$ exists at every point of $G$, and then they are equal; $\partial_{(m,\ell)} u$ exists on $G$ exactly when $\partial_\ell u$ and $\partial_m\partial_\ell u$ exist at every point of $G$, and then $\partial_{(m,\ell)} u = \partial_m\partial_\ell u$. (ii) For $r \ge 1$, $\alpha = (i_1, \dots, i_r)$ and $\beta = (i_1, \dots, i_{r-1})$, $\partial_\alpha u$ exists on $G$ exactly when $\partial_{i_r} u$ exists at every point of $G$ and $\partial_\beta(\partial_{i_r} u)$ exists on $G$, and then $\partial_\alpha u = \partial_\beta(\partial_{i_r} u)$. (iii) $u$ has the partial derivatives of $\mathcal{A}^{\le r}$ continuously on $G$ exactly when $u$ is $r$ times continuously differentiable; for $r = 2$, twice continuously differentiable.
2. (Linearity) If $u, v$ have the partial derivatives of the list $\mathcal{A}$ continuously on $G$ and $a, b$ are real numbers, then so does $au + bv$, and $\partial_\alpha(au + bv) = a\,\partial_\alpha u + b\,\partial_\alpha v$ for all $\alpha \in \mathcal{A}$. If $L$ is a linear differential operator on $G$ with list $\mathcal{A}$, then $Lu$ is continuous and $L(au + bv) = a\,Lu + b\,Lv$.
3. (**Superposition principle**) Let $L$ be as in (2), let $f, f_1, \dots, f_N : G \to \mathbb{R}$ be functions and $a_1, \dots, a_N$ real numbers, $N \ge 0$. (i) If each $u_k$ is a solution of $Lu_k = f_k$ on $G$, then $\sum_{k=1}^{N} a_ku_k$ is a solution of $Lu = \sum_{k=1}^{N} a_kf_k$ on $G$. In particular linear combinations of solutions of $Lu = 0$ are solutions, and the zero function is always a solution of $Lu = 0$. (ii) If $w$ is a solution of $Lu = f$ on $G$, then the solutions of $Lu = f$ on $G$ are exactly the functions $w + v$ with $v$ a solution of $Lv = 0$ on $G$.
4. (Locality) Let $(\mathcal{A}, \Phi)$ be a partial differential equation on $G$. For an open set $H \subseteq G$, restricting $\Phi$ to $H \times \mathbb{R}^{\mathcal{A}}$ gives an equation on $H$, which we call the same equation. (i) If $u$ is a solution on $G$, then $u|_H$ is a solution on $H$ and $\partial_\alpha(u|_H) = (\partial_\alpha u)|_H$ for all $\alpha \in \mathcal{A}$. (ii) If $\mathcal{G}$ is a set of open sets of $\mathbb{R}^n$ with $\bigcup \mathcal{G} = G$ and $u|_H$ is a solution on $H$ for every $H \in \mathcal{G}$, then $u$ is a solution on $G$.
5. (Four equations) Let $n = 2$, let $k$ and $c$ be positive real numbers and $g : G \to \mathbb{R}$ a function; in (i) and (ii) points of $\mathbb{R}^2$ are written $(x, t)$. (i) The **heat equation** is $\partial_2 u = k\,\partial_1\partial_1 u$ with list $\{\emptyset, (1), (2), (1,1)\}$. Thus $u$ is a solution on $G$ exactly when $u$ is continuous, $\partial_1 u$, $\partial_2 u$ and $\partial_1\partial_1 u$ exist at every point of $G$ and are continuous on $G$, and the equation holds; then $u$ is continuously differentiable. If $k$ is not mentioned, $k = 1$. The equation $\partial_2 u = k\,\partial_1\partial_1 u + g$ has the same list. (ii) The **wave equation** is $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u$, and its list is set to be $\mathcal{A}^{\le 2}$. Thus $u$ is a solution on $G$ exactly when $u$ is twice continuously differentiable and the equation holds. The number $c$ is called the **speed**. The equation $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u + g$ has the same list. (iii) The **Poisson equation** is $\partial_1\partial_1 u + \partial_2\partial_2 u = g$, and its list is set to be $\mathcal{A}^{\le 2}$. Thus $u$ is a solution on $G$ exactly when $u$ is twice continuously differentiable and $\operatorname{lap} u = g$ on $G$. For $g$ the zero function this is the Laplace equation, and its solutions are exactly the harmonic functions on $G$.
:::

## 직관

상미분방정식은 한 변수 함수의 값과 도함수 사이의 관계였습니다. 편미분방정식은 여러 변수 함수의 값과 편도함수 사이의 관계입니다. 쇠막대의 온도를 생각해 봅시다. 위치 $x$와 시각 $t$에서의 온도가 $u(x, t)$이면, 열방정식은 한 점의 온도가 바뀌는 빠르기 $\partial_2 u$가 그 시각의 온도 그래프가 휜 정도 $\partial_1\partial_1 u$에 비례한다고 말합니다. 책에 따라 $\partial_2 u$를 $u_t$로, $\partial_1\partial_1 u$를 $u_{xx}$로 적기도 합니다.

방정식을 적는 것만으로는 "해"가 무엇인지 정해지지 않습니다. 어떤 편도함수가 있어야 하고 연속이어야 하는지를 함께 정해야 합니다. 그 약속이 **목록**입니다. 열방정식에는 $\partial_2\partial_2 u$가 나오지 않으므로, 이 편도함수가 있는지는 묻지 않습니다. 반대로 파동방정식과 라플라스 방정식의 목록에는 식에 보이지 않는 $\partial_1\partial_2 u$와 $\partial_2\partial_1 u$도 넣었습니다. 그래야 "두 번 연속미분가능"이라는 앞 강의의 말과 같아지고, 라플라스 방정식의 해가 바로 조화함수가 됩니다.

선형 방정식의 가장 큰 장점은 해를 더하고 늘일 수 있다는 것입니다((3)). 쉬운 해를 여럿 찾아 일차결합으로 원하는 초깃값을 맞추는 방법이 여기서 나옵니다. (3)은 유한 개의 해에 대한 것입니다. 무한히 많은 해를 더하려면 급수의 합을 항마다 편미분해도 되는지를 따로 따져야 합니다.

(4)는 해인지 아닌지가 점마다 그 둘레만 보면 정해진다는 말입니다. 해라는 것이 편도함수의 값과 연속으로 정해지고, 두 가지 모두 점 가까이의 값에만 기대기 때문입니다.

## 증명

:::idea
번호 열의 편도함수는 편도함수를 거듭 잡은 것이므로, 한 번 편미분할 때의 성질([[partial-derivative|편도함수와 방향 미분계수]]의 (1)과 (5))을 번호 열의 길이에 대한 귀납으로 옮깁니다. 목록이 꼬리에 닫혀 있어서 귀납에 필요한 중간 편도함수가 언제나 목록 안에 있습니다.
:::

:::hint
$\alpha = (i_1, \dots, i_r)$에서 맨 앞의 $i_1$을 뗀 $(i_2, \dots, i_r)$는 $\alpha$의 꼬리이고, $\partial_\alpha u = \partial_{i_1}(\partial_{(i_2, \dots, i_r)} u)$입니다. (2)와 (4)는 이 식으로, (1)의 (iii)은 맨 뒤를 떼는 (1)의 (ii)로 귀납합니다.
:::

:::proof
"편도 ($n$)"은 [[partial-derivative|편도함수와 방향 미분계수]]의 번호이다. 정의에서 바로, $r \ge 1$이고 $\alpha = (i_1, \dots, i_r)$, $\alpha' = (i_2, \dots, i_r)$일 때 $\partial_\alpha u$가 $G$에서 있는 것은 정확히 $\partial_{\alpha'} u$가 $G$에서 있고 $G$의 모든 점에서 $\partial_{i_1}(\partial_{\alpha'} u)$가 있을 때이고, 이때
$$
\partial_\alpha u = \partial_{i_1}(\partial_{\alpha'} u) \qquad (\ast)
$$
이다. 정의의 함수 $u_r, \dots, u_1$이 $\alpha'$에 대한 함수들이기 때문이다.

**1의 증명.** (i) $\alpha = (j)$이면 정의의 함수는 $u_1 = u$와 $u_0 = \partial_j u$이다. $\alpha = (m, \ell)$이면 $u_2 = u$, $u_1 = \partial_\ell u$, $u_0 = \partial_m u_1$이고, $u_0(p)$는 [[second-partial-derivatives|이계 편도함수]]의 정의에서 $V = G$로 둔 $\partial_m\partial_\ell u(p)$이다. 거꾸로 $G$의 모든 점에서 $\partial_\ell u$와 $\partial_m\partial_\ell u$가 있으면 같은 항목의 (1)에 의해 $V = G$로 두어도 되므로 $\partial_{(m, \ell)} u$가 $G$에서 있다.

(ii) $\alpha$에 대한 함수 $u_r, u_{r-1}, \dots, u_0$이 있는 것은 정확히 $u_{r-1} = \partial_{i_r} u$가 $G$에서 정해지고, 함수 $\partial_{i_r} u$와 번호 열 $\beta$에 대한 함수 $u_{r-1}, \dots, u_0$이 있을 때이다.

(iii) $r$에 대한 귀납으로, 모든 함수 $u : G \to \mathbb{R}$에 대하여 진술이 성립함을 보인다. $r = 0$이면 $\mathcal{A}^{\le 0} = \{\emptyset\}$이고 두 조건은 모두 $u$가 연속이라는 것이다. $r$에서 성립한다고 하자. 길이가 $1$ 이상 $r + 1$ 이하인 번호 열은 길이가 $r$ 이하인 번호 열 $\beta$의 뒤에 어떤 $j$를 붙인 것이다. (ii)에 의해 $u$가 $\mathcal{A}^{\le r+1}$의 편도함수를 연속으로 갖는 것은 정확히 $u$가 연속이고, 모든 $j$에서 $\partial_j u$가 $G$의 모든 점에서 있으며 함수 $\partial_j u$가 $\mathcal{A}^{\le r}$의 편도함수를 연속으로 가질 때이다. 귀납 가정에 의해 마지막 조건은 $\partial_j u$가 $r$번 연속미분가능하다는 것과 같으므로, 전체는 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 정의에서 $u$가 $r + 1$번 연속미분가능하다는 것이다. $r = 2$이면 그 항목의 (1)의 (iii)을 쓴다.

**2의 증명.** $\alpha \in \mathcal{A}$의 길이 $r$에 대한 귀납으로 $\partial_\alpha(au + bv)$가 $G$에서 있고 $a\,\partial_\alpha u + b\,\partial_\alpha v$와 같음을 보인다. $r = 0$이면 분명하다. $r \ge 1$이고 $\alpha' = (i_2, \dots, i_r)$이면 $\alpha' \in \mathcal{A}$이므로 귀납 가정에 의해 $\partial_{\alpha'}(au + bv) = a\,\partial_{\alpha'} u + b\,\partial_{\alpha'} v$이다. 편도 (5)에 의해 $G$의 모든 점에서 이 함수의 $i_1$번째 편도함수가 있고 $a\,\partial_{i_1}\partial_{\alpha'} u + b\,\partial_{i_1}\partial_{\alpha'} v$이다. $(\ast)$에 의해 이것이 원하는 식이다. 연속함수의 상수배와 합은 연속이므로([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)) $\partial_\alpha(au + bv)$는 연속이다.

$Lu$는 연속함수 $c_\alpha\,\partial_\alpha u$의 유한 합이므로 연속이고, $\mathcal{A}$ 위의 합의 선형성([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i))에 의해 $L(au + bv) = a\,Lu + b\,Lv$이다.

**3의 증명.** (i) $N$에 대한 귀납이다. $N = 0$이면 두 합은 영함수이고, 영함수의 모든 $\partial_\alpha$는 영함수이므로(편도 (6)의 (i)) 영함수는 $Lu = 0$의 해이다. $N$에서 성립하면 (2)를 $u = \sum_{k=1}^{N} a_ku_k$, $v = u_{N+1}$, $a = 1$, $b = a_{N+1}$에 써서 $N + 1$에서 얻는다.

(ii) $v$가 $Lv = 0$의 해이면 (2)에 의해 $L(w + v) = f$이다. 거꾸로 $u$가 $Lu = f$의 해이면 $v = u - w$는 (2)에 의해 $\mathcal{A}$의 편도함수를 연속으로 갖고 $Lv = f - f = 0$이며 $u = w + v$이다.

**4의 증명.** (i) $\alpha \in \mathcal{A}$의 길이에 대한 귀납으로 $\partial_\alpha(u|_H)$가 $H$에서 있고 $(\partial_\alpha u)|_H$와 같음을 보인다. 길이가 $0$이면 분명하다. $\alpha'$에서 성립하면 $H$의 점 $p$에서 편도 (1)의 (iii)을 함수 $\partial_{\alpha'} u$와 열린집합 $H$에 쓰고 $(\ast)$를 쓴다. 연속함수의 제한은 연속이고([[subspace-and-continuity|부분공간 위상과 연속]]의 (2)), 방정식은 $H$의 점에서 그대로 성립한다.

(ii) $\alpha \in \mathcal{A}$의 길이에 대한 귀납으로, $\partial_\alpha u$가 $G$에서 있고 모든 $H \in \mathcal{G}$에서 $(\partial_\alpha u)|_H = \partial_\alpha(u|_H)$임을 보인다. 길이가 $0$이면 분명하다. 길이가 $1$ 이상이라 하자. $\alpha' \in \mathcal{A}$이므로 귀납 가정에 의해 $\partial_{\alpha'} u$가 $G$에서 있고 모든 $H \in \mathcal{G}$에서 $(\partial_{\alpha'} u)|_H = \partial_{\alpha'}(u|_H)$이다. $p \in G$이고 $p \in H \in \mathcal{G}$라 하자. $u|_H$가 해이므로 $\partial_{i_1}(\partial_{\alpha'}(u|_H))(p)$가 있고, 편도 (1)의 (iii)에 의해 $\partial_{i_1}(\partial_{\alpha'} u)(p)$가 있으며 두 수는 같다. $p$는 $G$의 아무 점이고 $H$는 $p$를 품는 $\mathcal{G}$의 아무 원소이므로 $(\ast)$에 의해 원하는 것을 얻는다.

$p \in H \in \mathcal{G}$이면 $(\partial_\alpha u)|_H$는 연속이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (4)에 의해 $\partial_\alpha u$는 $p$에서 연속이다. 방정식은 점 $p$에서 $\partial_\alpha u(p) = \partial_\alpha(u|_H)(p)$이므로 성립한다.

**5의 증명.** (i) 식에 나오는 번호 열은 $(2)$와 $(1, 1)$이고, 그 꼬리는 $\emptyset$, $(2)$, $(1)$, $(1, 1)$이다. $\partial_1 u$와 $\partial_2 u$가 $G$의 모든 점에서 있고 연속이므로 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $u$는 연속미분가능하다. 나머지는 (1)의 (i)이다. (ii)와 (iii)의 앞부분은 (1)의 (iii)이다. $u$가 두 번 연속미분가능하면 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (8)의 (i)에 의해 $\operatorname{lap} u = \partial_1\partial_1 u + \partial_2\partial_2 u$이고, $g = 0$일 때의 조건은 그 항목의 (8)의 (iii)에 의해 $u$가 조화함수라는 것이다.
:::

## 예시와 반례

:::example[열방정식의 두 해와 그 일차결합]
$G = \mathbb{R}^2$에서
$$
\begin{aligned}
u_1(x, t) &= x^3 + 6xt, \\
u_2(x, t) &= \exp(-4t)\sin 2x
\end{aligned}
$$
로 둡시다. $\partial_2 u_1 = 6x = \partial_1\partial_1 u_1$이고 $\partial_2 u_2 = -4u_2 = \partial_1\partial_1 u_2$입니다([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]). 목록의 편도함수가 모두 연속이므로 두 함수는 $\mathbb{R}^2$에서 열방정식의 해입니다. (3)에 의해 모든 실수 $a$, $b$에서 $au_1 + bu_2$도 해입니다. $t = 0$에서의 값은 $ax^3 + b\sin 2x$이므로, 이 꼴의 초깃값은 두 해만으로 맞출 수 있습니다.
:::

:::counterexample[버거스 방정식의 해를 두 배 한 함수]
$G = \{(x, t) \in \mathbb{R}^2 : -1 < t\}$에서 방정식 $\partial_2 u + u\,\partial_1 u = 0$을 생각합시다. $u$와 $\partial_1 u$를 곱한 항이 있어 $Lu = f$ 꼴이 아닙니다. $u(x, t) = x(1 + t)^{-1}$이면
$$
\begin{aligned}
\partial_2 u &= -x(1 + t)^{-2}, \\
u\,\partial_1 u &= x(1 + t)^{-2}
\end{aligned}
$$
이므로 $u$는 해입니다. 그러나 $v = 2u$이면 $\partial_2 v + v\,\partial_1 v = 2x(1 + t)^{-2}$이고, $x \ne 0$인 점에서 $0$이 아닙니다. 선형이 아닌 방정식에서는 해의 상수배가 해가 아닐 수 있습니다.
:::

:::counterexample[좌우 반평면에서는 해이지만 평면에서는 해가 아닌 연속함수]
$u(x) = |x_1|$로 정한 $u : \mathbb{R}^2 \to \mathbb{R}$는 연속입니다. $\{x : x_1 > 0\}$에서는 $x_1$, $\{x : x_1 < 0\}$에서는 $-x_1$이므로 두 열린집합에서 라플라스 방정식의 해입니다. 그러나 $x_1 = 0$인 점에서는 $\partial_1 u$가 없으므로 $\mathbb{R}^2$에서는 해가 아닙니다. 두 열린집합의 합집합은 직선 $x_1 = 0$을 뺀 집합이라 (4)의 (ii)로는 $\mathbb{R}^2 - \{x : x_1 = 0\}$에서 해라는 것까지만 나옵니다.
:::

## 확인 질문

:::check[방정식의 식이 같아도 목록이 다르면 해가 달라지는가?]
달라질 수 있습니다. $\partial_1\partial_2 u = 0$이라는 식만 적으면 목록은 $\{\emptyset, (2), (1, 2)\}$입니다. $u(x) = |x_1|$이면 $\partial_2 u = 0$이고 $\partial_1\partial_2 u = 0$이므로 $u$는 $\mathbb{R}^2$에서 이 목록에 대한 해입니다. 목록을 $\mathcal{A}^{\le 2}$로 정하면 $x_1 = 0$인 점에서 $\partial_1 u$가 없으므로 $u$는 해가 아닙니다.
:::

:::check[비동차 방정식 Lu = f 의 두 해의 합은 다시 Lu = f 의 해인가?]
$f$가 영함수가 아니면 아닙니다. $Lu_1 = f$이고 $Lu_2 = f$이면 (3)의 (i)에 의해 $L(u_1 + u_2) = 2f$이고, $f(x) \ne 0$인 점에서 $2f(x) \ne f(x)$입니다. 두 해의 차 $u_1 - u_2$는 동차 방정식 $Lu = 0$의 해입니다.
:::

:::check[목록이 ∅ 하나뿐이면 고전적 해는 어떤 함수인가?]
$\mathcal{A} = \{\emptyset\}$이면 편도함수가 나오지 않는 방정식이고, 해는 $x$와 $u(x)$ 사이의 관계를 만족하는 연속함수입니다. 예를 들어 $u(x) - f(x) = 0$의 고전적 해는 $f$가 연속이면 $f$ 하나이고, $f$가 연속이 아니면 없습니다.
:::
