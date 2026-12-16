---
title: k번 연속미분가능한 곡선
title_en: k Times Continuously Differentiable Curves
aliases: [k번 연속미분가능한 곡선의 j계 도함수, 곡선의 고계 도함수, k times continuously differentiable curve, higher derivatives of a curve]
kind: definition
field: differential-geometry
msc: ["53A04", "26B05"]
level: undergrad
summary: "구간 위의 곡선 γ : I → ℝⁿ 이 k번 연속미분가능하다는 것을 성분마다 정하고 j계 도함수 γ^(j) 를 성분의 j계 도함수로 정한다. 닫힌구간에서 k = 1 이면 벡터 미적분의 연속미분가능한 곡선과 같은 말이다. 합, 실함수배, 선형사상과 평행이동, 내적, 0 이 되지 않는 곡선의 노름, k번 연속미분가능한 함수와의 합성이 다시 k번 연속미분가능하다는 것과, 적분으로 만든 곡선의 차수가 하나 오른다는 것을 진술한다."
requires: [interval, real-valued-function, function-composition, real-function-space, finite-sum-of-vectors, standard-inner-product, norm-in-inner-product-space, linear-map, matrix-of-a-linear-map, continuous-function, continuity-of-maps-into-rn, continuity-agrees-with-analysis, chain-rule, higher-derivative, curves-and-mean-value-inequality, curve-on-a-closed-interval, integral-of-vector-valued-function, rules-for-higher-derivatives-of-real-functions]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "1 Definitions, C Parametrized curves, p.11, curves.tex:83–88; D Smooth curves, p.12–13, curves.tex:142–162; 3 Curvature, A Acceleration of a unit-speed curve, p.28, curve-curvature-new.tex:19–22; 5 Torsion, Exercise 5.6, p.50, torsion-new.tex:183–185"
    checked: original
    note: "출처는 실함수가 모든 차수의 도함수를 정의역 전체에서 가질 때 smooth 라 하고, 좌표 함수가 모두 smooth 인 매개화를 smooth 라 하며(parametrized curve 를 smooth 라 할 때는 regular 도 요구한다), 속도 벡터 γ′(t) = (x′(t), y′(t), z′(t)) 를 좌표 함수의 도함수로 적는다(p.13). 이 항목은 무한 번이 아니라 k번 연속미분가능을 성분마다 정한다. 출처의 smooth 매개화는 이 항목의 뜻으로 모든 k 에서 k번 연속미분가능한 곡선이다(실함수의 고계 도함수의 규칙 (1)의 (iv)). 출처는 매개화된 곡선(parametrized curve)을 원이나 구간 위의 연속 사상으로 정하고, curve 라는 말은 매개화된 곡선인지 단순 곡선인지 밝히지 않을 때 쓴다고 적는다(C Parametrized curves, p.11). 이 항목의 곡선은 다변수 해석학의 것, 곧 구간 위의 함수 자신이다. (2)의 (ii)의 내적의 곱 규칙은 출처 3장 A(p.28)가 'Recall that the derivative of a scalar product satisfies the product rule' 로 적는 것이다. 예 '성분이 $t$, $t^2$, $t^3$인 곡선의 고계 도함수'의 곡선은 출처 Exercise 5.6(p.50)이 곡률과 열률을 구하라고 하는 moment curve (t, t², t³) 와 같은 함수이다."
  - ref: lebl-basic-analysis-2
    loc: "9.2절 Path integrals, 9.2.1소절 Piecewise smooth paths 의 첫 문단 (p.71)"
    checked: original
    note: "출처는 γ : [a, b] → ℝⁿ 이 연속미분가능하다는 것을 모든 성분이 연속미분가능한 것으로 적는다. (1)의 (v)는 이 항목의 k = 1 인 경우가 벡터 미적분의 연속미분가능한 곡선(출처의 이 정의)과 같다는 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(단순 주기 곡선의 동치 꼴, 출처의 simple curve 정의 대조)"
updated: 2026-12-16
---

:::statement
구간과 닫힌구간은 [[interval]]의 것이고, 실함수와 그 연산은 [[real-valued-function]]의 것이며, 합성은 [[function-composition]]의 것이다. $n$은 자연수이고, $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 것이며, [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선, 곡선의 미분가능, 도함수 $\gamma'$, 곡선의 연속미분가능은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, 성분 함수 $\gamma_i$와 함수 $\gamma + \eta$, $u\gamma$, $\langle \gamma, \eta \rangle$, $\lVert \gamma \rVert$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 머리말에서 $X = I$로 둔 것이다. 곡선의 연속은 그 항목처럼 구간에 $\mathbb{R}$의 보통 거리의 부분공간 거리, $\mathbb{R}^n$에 [[euclidean-metric-on-rn|유클리드 거리]]를 주어 [[continuous-map|위상공간 사이의 연속함수]]의 뜻으로 묻는다. 실함수의 $k$번 연속미분가능과 $j$계 도함수 $u^{(j)}$는 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]과 [[higher-derivative|고계 도함수]]의 것이다. 아래에서 $I$는 구간이고 $k$는 $0$ 이상인 정수이다.

**$k$번 연속미분가능한 곡선.** 곡선 $\gamma : I \to \mathbb{R}^n$이 **$k$번 연속미분가능하다**($k$ times continuously differentiable)는 것은 정확히 모든 $i \in \{1, \dots, n\}$에서 성분 함수 $\gamma_i : I \to \mathbb{R}$가 $k$번 연속미분가능할 때이다. 이런 $\gamma$를 $I$ 위의 **$k$번 연속미분가능한 곡선**이라 한다. 이때 $0 \le j \le k$인 정수 $j$마다, $t$에서의 값이 $i$에서의 값이 $\gamma_i^{(j)}(t)$인 $\mathbb{R}^n$의 원소인 곡선을 $\gamma^{(j)} : I \to \mathbb{R}^n$으로 쓰고 $\gamma$의 **$j$계 도함수**라 한다([[real-function-space|실숫값 함수의 공간]]의 (G)). 곧 $\gamma^{(j)}$의 $i$번째 성분 함수는 $\gamma_i^{(j)}$이다. $\gamma^{(2)}$를 $\gamma''$으로도 쓴다. **기호 $\gamma^{(j)}$는 $\gamma$가 $j$번 연속미분가능할 때만 쓴다.**

다음이 성립한다. 아래에서 $\gamma$, $\eta : I \to \mathbb{R}^n$은 곡선이다.

1. (차수)
   - (i) $\gamma^{(0)} = \gamma$이다. $\gamma$가 $0$번 연속미분가능한 것은 정확히 $\gamma$가 연속일 때이다. $\gamma$가 $1$번 연속미분가능한 것은 정확히 $\gamma$가 연속미분가능할 때이고, 이때 $\gamma^{(1)} = \gamma'$이다.
   - (ii) $\gamma$가 $k + 1$번 연속미분가능한 것은 정확히 $\gamma$가 연속미분가능하고 도함수 $\gamma'$이 $k$번 연속미분가능할 때이다. 이때 $0 \le j \le k$인 모든 정수 $j$에서 $(\gamma')^{(j)} = \gamma^{(j+1)}$이다. 또 $\gamma$가 $k$번 연속미분가능하고 $0 \le j < k$이면 $\gamma^{(j)}$는 연속미분가능하고 $(\gamma^{(j)})' = \gamma^{(j+1)}$이다. 특히 $\gamma$가 $2$번 연속미분가능하면 $\gamma'' = (\gamma')'$이다.
   - (iii) $\gamma$가 $k$번 연속미분가능하고 $r$가 $0 \le r \le k$인 정수이면 $\gamma$는 $r$번 연속미분가능하고, 두 정의의 $\gamma^{(j)}$ ($0 \le j \le r$)는 같다. 이때 $0 \le j \le k$인 모든 $j$에서 $\gamma^{(j)}$는 연속이다.
   - (iv) $J$가 구간이고 $J \subseteq I$이며 $\gamma$가 $k$번 연속미분가능하면, 제한 $\gamma|_J$도 $k$번 연속미분가능하고 $0 \le j \le k$에서 $(\gamma|_J)^{(j)} = \gamma^{(j)}|_J$이다.
   - (v) $a < b$이고 $I = [a, b]$이면, $\gamma$가 $1$번 연속미분가능한 것은 정확히 $\gamma$가 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 뜻으로 $[a, b]$ 위의 연속미분가능한 곡선일 때이다.
2. (연산) $\gamma$와 $\eta$가 $k$번 연속미분가능하고, $u : I \to \mathbb{R}$가 $k$번 연속미분가능하며, $\alpha$가 실수, $m$이 자연수, $T \in L(\mathbb{R}^n, \mathbb{R}^m)$, $w \in \mathbb{R}^m$이라 하자.
   - (i) 곡선 $\gamma + \eta$, $\alpha\gamma$, $u\gamma$는 $k$번 연속미분가능하고, $t$에서의 값이 $T\gamma(t) + w$인 곡선 $I \to \mathbb{R}^m$도 $k$번 연속미분가능하다. 특히 $p$, $v \in \mathbb{R}^n$이면 $t$에서의 값이 $p + tv$인 곡선과 상수 곡선은 모든 $k$에서 $k$번 연속미분가능하다.
   - (ii) 실함수 $\langle \gamma, \eta \rangle : I \to \mathbb{R}$는 $k$번 연속미분가능하다.
   - (iii) 모든 $t \in I$에서 $\gamma(t) \ne 0_{\mathbb{R}^n}$이면, 실함수 $\lVert \gamma \rVert : I \to \mathbb{R}$는 $k$번 연속미분가능하고, 모든 $t \in I$에서 $0 < \lVert \gamma(t) \rVert$이다. $1 \le k$이면 모든 $t \in I$에서
     $$
     \lVert \gamma \rVert'(t) = \frac{\langle \gamma(t), \gamma'(t) \rangle}{\lVert \gamma(t) \rVert}
     $$
     이다.
   - (iv) $1 \le k$이면 (i)과 (ii)의 곡선과 실함수의 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)의 식으로 주어진다. 곧 $(u\gamma)' = u'\gamma + u\gamma'$, $\langle \gamma, \eta \rangle' = \langle \gamma', \eta \rangle + \langle \gamma, \eta' \rangle$이고, $t$에서의 값이 $T\gamma(t) + w$인 곡선의 $t$에서의 미분계수는 $T\gamma'(t)$이다.
3. (다시 매기기) $J$가 구간이고 $h : J \to I$를 $J$ 위의 실함수로 본 것이 $k$번 연속미분가능하며 $\gamma$가 $k$번 연속미분가능하면, 곡선 $\gamma \circ h : J \to \mathbb{R}^n$은 $k$번 연속미분가능하다. $1 \le k$이면 모든 $s \in J$에서 $(\gamma \circ h)'(s) = h'(s)\,\gamma'(h(s))$이다.
4. (적분과 미적분의 기본정리) 적분 $\int_\alpha^\beta \gamma$는 [[integral-of-vector-valued-function|ℝⁿ 값 함수의 적분]]의 것이다.
   - (i) $\gamma$가 $1$번 연속미분가능하면 $I$의 모든 원소 $\alpha$, $\beta$에서 $\int_\alpha^\beta \gamma' = \gamma(\beta) - \gamma(\alpha)$이다. 특히 모든 $t \in I$에서 $\gamma'(t) = 0_{\mathbb{R}^n}$이면 $\gamma$는 값이 하나인 곡선이다.
   - (ii) $\gamma$가 $k$번 연속미분가능하고 $p \in I$, $c \in \mathbb{R}^n$이면, $x$에서의 값이 $c + \int_p^x \gamma$인 곡선 $\zeta : I \to \mathbb{R}^n$은 $k + 1$번 연속미분가능하고 $\zeta' = \gamma$, $\zeta(p) = c$이다. 글자 $\zeta$는 이 번호 안에서만 쓴다.

**같은 이름.** [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 "$k$번 연속미분가능한 사상"은 $\mathbb{R}^n$의 열린집합 위의 사상에 대한 것이고, 이 항목의 것은 구간 위의 곡선에 대한 것이다. 성분마다 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (9)의 (i)를 쓰면, 열린구간 위에서는 두 말이 같은 성분 조건이 된다.
:::

:::english
Intervals, real functions, $\mathbb{R}^n$ with the standard inner product and its norm, curves and their derivatives, components $\gamma_i$, and the functions $\gamma + \eta$, $u\gamma$, $\langle \gamma, \eta \rangle$, $\lVert \gamma \rVert$ are as in the earlier entries. $I$ is an interval and $k \ge 0$ an integer.

**$k$ times continuously differentiable curves.** A curve $\gamma : I \to \mathbb{R}^n$ is **$k$ times continuously differentiable** if every component $\gamma_i : I \to \mathbb{R}$ is $k$ times continuously differentiable. For $0 \le j \le k$ the **$j$th derivative** $\gamma^{(j)} : I \to \mathbb{R}^n$ is the curve whose $i$th component is $\gamma_i^{(j)}$; $\gamma^{(2)}$ is also written $\gamma''$. The symbol $\gamma^{(j)}$ is used only when $\gamma$ is $j$ times continuously differentiable.

1. (Order) (i) $\gamma^{(0)} = \gamma$; $0$ times means continuous, and $1$ time means continuously differentiable, with $\gamma^{(1)} = \gamma'$. (ii) $\gamma$ is $k + 1$ times continuously differentiable iff it is continuously differentiable and $\gamma'$ is $k$ times; then $(\gamma')^{(j)} = \gamma^{(j+1)}$, and $(\gamma^{(j)})' = \gamma^{(j+1)}$ for $j < k$. (iii) Lower orders follow, and every $\gamma^{(j)}$, $j \le k$, is continuous. (iv) Restrictions to subintervals keep the property. (v) On $[a, b]$, $1$ time continuously differentiable is the same as a continuously differentiable curve of vector calculus.
2. (Operations) If $\gamma$, $\eta$, $u$ are $k$ times continuously differentiable, so are $\gamma + \eta$, $\alpha\gamma$, $u\gamma$, $T\gamma + w$, and the real function $\langle \gamma, \eta \rangle$; if $\gamma$ never vanishes, so is $\lVert \gamma \rVert$, with $\lVert \gamma \rVert' = \langle \gamma, \gamma' \rangle / \lVert \gamma \rVert$ for $k \ge 1$. Lines $p + tv$ and constant curves are $k$ times continuously differentiable for every $k$. The derivatives are given by the usual rules.
3. (Reparametrization) If $h : J \to I$ and $\gamma$ are $k$ times continuously differentiable, so is $\gamma \circ h$, with $(\gamma \circ h)' = h'\,(\gamma' \circ h)$ for $k \ge 1$.
4. (Integrals) (i) If $\gamma$ is $1$ time continuously differentiable, then $\int_\alpha^\beta \gamma' = \gamma(\beta) - \gamma(\alpha)$; if $\gamma' = 0$, then $\gamma$ is constant. (ii) If $\gamma$ is $k$ times continuously differentiable, then $\zeta(x) = c + \int_p^x \gamma$ is $k + 1$ times continuously differentiable with $\zeta' = \gamma$ and $\zeta(p) = c$.
:::

## 직관

곡선 $\gamma(t) = (\gamma_1(t), \dots, \gamma_n(t))$를 미분한다는 것은 좌표마다 미분한다는 것입니다. 그래서 "몇 번 미분할 수 있는가"도 좌표마다 묻고, 가장 덜 매끄러운 좌표가 곡선 전체의 차수를 정합니다. 예를 들어 $\gamma(t) = (t, t|t|)$는 첫 좌표는 몇 번이든 미분할 수 있지만 둘째 좌표 때문에 $1$번 연속미분가능에서 멈춥니다.

미분기하에서는 곡선의 속도 $\gamma'$, 가속도 $\gamma''$, 그 다음 도함수 $\gamma'''$까지 씁니다. 곡률을 정하려면 $2$번, 열률을 정하려면 $3$번 연속미분가능해야 합니다. 이 항목은 그 차수를 셀 말과, 곡선에 하는 계산(더하기, 함수배, 내적, 노름, 다시 매기기, 적분)이 차수를 어떻게 바꾸는지를 모읍니다. 노름은 곡선이 $0$을 지나는 곳에서 꺾일 수 있으므로(실수에서 $|t|$가 $0$에서 꺾이듯이) (2)의 (iii)은 $\gamma$가 $0$이 되지 않는다고 가정합니다.

## 증명

:::idea
모든 것은 성분마다 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]을 쓰는 것이다. 내적과 노름은 성분의 곱의 합과 그 제곱근이고, 선형사상은 행렬의 행과의 내적이다.
:::

:::hint
$\langle \gamma(t), \eta(t) \rangle = \gamma_1(t)\eta_1(t) + \cdots + \gamma_n(t)\eta_n(t)$이고 $\lVert \gamma(t) \rVert = \sqrt{\langle \gamma(t), \gamma(t) \rangle}$이다.
:::

:::proof
"규칙 (n)"은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 번호이고, "곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호이다.

**(1).** (i) [[higher-derivative|고계 도함수]]의 (1)에 의해 각 $i$에서 $\gamma_i^{(0)} = \gamma_i$이므로 $\gamma^{(0)} = \gamma$이다. 규칙 (1)의 (i)에 의해 $\gamma$가 $0$번 연속미분가능한 것은 정확히 모든 $\gamma_i$가 연속함수일 때이다. [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 이것은 모든 $\gamma_i$가 위상의 뜻으로 연속인 것과 같고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)에 의해 $\gamma$가 연속인 것과 같다. 또 규칙 (1)의 (i)에 의해 $\gamma$가 $1$번 연속미분가능한 것은 정확히 모든 $\gamma_i$가 연속미분가능할 때이고, 이것이 곡선의 연속미분가능의 정의이다. 이때 $\gamma_i^{(1)} = \gamma_i'$이므로 $\gamma^{(1)}$과 $\gamma'$은 모든 성분이 같아 같은 곡선이다.

(ii) 규칙 (1)의 (ii)를 성분마다 쓴다. $\gamma$가 $k + 1$번 연속미분가능한 것은 정확히 모든 $\gamma_i$가 미분가능하고 $\gamma_i'$이 $k$번 연속미분가능할 때이다. 이때 규칙 (1)의 (iii)에 의해 $\gamma_i$는 $1$번, 곧 연속미분가능하므로 $\gamma$는 연속미분가능하고, $\gamma'$의 $i$번째 성분 함수는 $\gamma_i'$이므로 $\gamma'$은 $k$번 연속미분가능하다. 거꾸로 $\gamma$가 연속미분가능하고 $\gamma'$이 $k$번 연속미분가능하면 모든 $\gamma_i$가 미분가능하고 $\gamma_i'$이 $k$번 연속미분가능하다. 성분 등식 $(\gamma_i')^{(j)} = \gamma_i^{(j+1)}$(규칙 (1)의 (ii))에서 $(\gamma')^{(j)} = \gamma^{(j+1)}$이다. 마지막으로 $\gamma$가 $k$번 연속미분가능하고 $j < k$이면 각 $\gamma_i$는 $j + 1$번 미분가능하므로 [[higher-derivative|고계 도함수]]의 (1)에 의해 $\gamma_i^{(j)}$는 미분가능한 함수이고 $(\gamma_i^{(j)})' = \gamma_i^{(j+1)}$이다. 규칙 (1)의 (iii)에 의해 $\gamma_i^{(j+1)}$은 연속함수이므로 $\gamma_i^{(j)}$는 연속미분가능하다. 성분을 모으면 $\gamma^{(j)}$는 연속미분가능하고 $(\gamma^{(j)})' = \gamma^{(j+1)}$이다.

(iii) 규칙 (1)의 (iii)을 성분마다 쓴다. $j$계 도함수의 성분은 [[higher-derivative|고계 도함수]]의 $\gamma_i^{(j)}$ 하나뿐이므로 두 정의의 $\gamma^{(j)}$는 같다. 각 $\gamma_i^{(j)}$가 연속함수이므로 (i)의 앞 절반과 같은 방식으로 $\gamma^{(j)}$는 연속이다.

(iv) 규칙 (1)의 (v)를 성분마다 쓴다. $\gamma|_J$의 $i$번째 성분 함수는 $\gamma_i|_J$이다.

(v) (i)에 의해 $1$번 연속미분가능은 곡선의 연속미분가능과 같고, [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 정의는 $[a, b]$ 위의 곡선이 곡선의 뜻으로 연속미분가능하다는 것이다.

**(2).** (i) $\gamma + \eta$, $\alpha\gamma$, $u\gamma$의 $i$번째 성분 함수는 차례로 $\gamma_i + \eta_i$, $\alpha\gamma_i$, $u\gamma_i$이므로 규칙 (2), (3)에 의해 $k$번 연속미분가능하다. 다음으로 (ii)를 먼저 보인다.

(ii) 각 $t$에서 $\langle \gamma(t), \eta(t) \rangle = \gamma_1(t)\eta_1(t) + \cdots + \gamma_n(t)\eta_n(t)$이다([[standard-inner-product|표준내적]]의 정의). $1 \le q \le n$인 $q$마다 $t$에서의 값이 $\gamma_1(t)\eta_1(t) + \cdots + \gamma_q(t)\eta_q(t)$인 실함수를 $S_q$라 하자(이 증명 안에서만 쓰는 이름이다). [[finite-sum-of-vectors|벡터의 유한 합]]의 재귀에 의해 $S_1 = \gamma_1\eta_1$이고 $q < n$이면 $S_{q+1} = S_q + \gamma_{q+1}\eta_{q+1}$이다. 규칙 (3)에 의해 각 $\gamma_q\eta_q$는 $k$번 연속미분가능하므로, $q$에 대한 귀납과 규칙 (2)에 의해 모든 $S_q$는 $k$번 연속미분가능하다. $\langle \gamma, \eta \rangle = S_n$이다.

(i)의 나머지. $p$, $v \in \mathbb{R}^n$이면 $t$에서의 값이 $p + tv$인 곡선의 $i$번째 성분 함수는 $t$에서의 값이 $v_i t + p_i$인 일차함수이므로 규칙 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하다. $v = 0_{\mathbb{R}^n}$이면 상수 곡선이다. 이제 $[T]$를 [[matrix-of-a-linear-map|선형사상의 행렬]]이라 하고 $r_i \in \mathbb{R}^n$을 그 $i$번째 행이라 하자($i \in \{1, \dots, m\}$). 선형사상의 행렬 (1)과 [[standard-inner-product|표준내적]]의 (3)에 의해 모든 $t$에서 $T\gamma(t) = [T]\gamma(t)$이고 그 $i$에서의 값은 $\langle r_i, \gamma(t) \rangle$이다. 값이 $r_i$인 상수 곡선은 $k$번 연속미분가능하므로 (ii)에 의해 $t$에서의 값이 $\langle r_i, \gamma(t) \rangle$인 실함수는 $k$번 연속미분가능하고, 규칙 (2)에 의해 여기에 상수 $w_i$를 더한 것도 그렇다. 이것이 $t$에서의 값이 $T\gamma(t) + w$인 곡선의 $i$번째 성분 함수이다.

(iii) 각 $t$에서 $\gamma(t) \ne 0_{\mathbb{R}^n}$이므로 [[standard-inner-product|표준내적]]의 (1)에 의해 $0 < \langle \gamma(t), \gamma(t) \rangle$이고, [[norm-in-inner-product-space|노름]]의 (1)에 의해 $0 < \lVert \gamma(t) \rVert$이다. 노름의 정의에 의해 $\lVert \gamma(t) \rVert = \sqrt{\langle \gamma(t), \gamma(t) \rangle}$이다. (ii)에 의해 $\langle \gamma, \gamma \rangle$는 $k$번 연속미분가능하고 값이 모두 양수이므로 규칙 (6)에 의해 $\lVert \gamma \rVert$는 $k$번 연속미분가능하다. $1 \le k$이면 같은 (6)과 곡선 (3)에 의해
$$
\begin{aligned}
\lVert \gamma \rVert'(t) &= \frac{\langle \gamma, \gamma \rangle'(t)}{2\lVert \gamma(t) \rVert} \\
&= \frac{2\langle \gamma(t), \gamma'(t) \rangle}{2\lVert \gamma(t) \rVert}
\end{aligned}
$$
이다. 여기서 $\langle \gamma, \gamma \rangle'(t) = \langle \gamma'(t), \gamma(t) \rangle + \langle \gamma(t), \gamma'(t) \rangle$이고 내적은 대칭이다.

(iv) $1 \le k$이면 (1)의 (i), (iii)에 의해 $\gamma$, $\eta$, $u$는 미분가능하므로 곡선 (3)을 그대로 쓴다. 평행이동은 곡선 (4)의 상수 곡선의 도함수가 $0_{\mathbb{R}^m}$이라는 것과 곡선 (3)의 합의 규칙으로 더해진다.

**(3).** 각 $i$에서 $\gamma \circ h$의 $i$번째 성분 함수는 $\gamma_i \circ h$이고, 규칙 (5)를 $u = h$, $w = \gamma_i$에 쓰면 $k$번 연속미분가능하다. $1 \le k$이면 $h$와 $\gamma_i$는 미분가능하고 [[chain-rule|연쇄 법칙]]의 (2)에 의해 $(\gamma_i \circ h)'(s) = \gamma_i'(h(s))\,h'(s)$이다. 이것이 $h'(s)\,\gamma'(h(s))$의 $i$에서의 값이다.

**(4).** (i) $\gamma$가 $1$번 연속미분가능하면 (1)의 (i)에 의해 연속미분가능하므로 [[integral-of-vector-valued-function|ℝⁿ 값 함수의 적분]]의 (5)의 (ii)에 의해 $I$의 모든 원소 $\alpha$, $\beta$에서 $\int_\alpha^\beta \gamma' = \gamma(\beta) - \gamma(\alpha)$이다. $\gamma'$의 값이 모두 $0_{\mathbb{R}^n}$이면 각 성분 함수의 적분이 $0$이므로 같은 항목의 정의에 의해 $\int_\alpha^\beta \gamma' = 0_{\mathbb{R}^n}$이고, 모든 $\alpha$, $\beta$에서 $\gamma(\beta) = \gamma(\alpha)$이다.

(ii) (1)의 (i), (iii)에 의해 $\gamma$는 연속이다. 적분의 (5)의 (i)에 의해 $x$에서의 값이 $\int_p^x \gamma$인 곡선은 연속미분가능하고 그 도함수는 $\gamma$이며 $p$에서의 값은 $0_{\mathbb{R}^n}$이다. (2)의 (i)에 의해 값이 $c$인 상수 곡선은 연속미분가능하고 도함수가 $0_{\mathbb{R}^n}$이므로, 곡선 (3)에 의해 $\zeta$는 연속미분가능하고 $\zeta' = \gamma$, $\zeta(p) = c$이다. $\gamma$가 $k$번 연속미분가능하므로 (1)의 (ii)에 의해 $\zeta$는 $k + 1$번 연속미분가능하다. $\blacksquare$
:::

## 예시와 반례

:::example[성분이 $t$, $t^2$, $t^3$인 곡선의 고계 도함수]
$\gamma(t) = (t, t^2, t^3)$으로 정한 $\gamma : \mathbb{R} \to \mathbb{R}^3$의 성분은 다항함수이므로 모든 $k$에서 $k$번 연속미분가능하고
$$
\begin{aligned}
\gamma'(t) &= (1, 2t, 3t^2), \\
\gamma''(t) &= (0, 2, 6t), \\
\gamma^{(3)}(t) &= (0, 0, 6)
\end{aligned}
$$
이며, $j \ge 4$이면 $\gamma^{(j)}$는 값이 $0_{\mathbb{R}^3}$인 상수 곡선이다. $\langle \gamma'(t), \gamma''(t) \rangle = 4t + 18t^3$이다.
:::

:::counterexample[성분 하나가 꺾이는 곡선]
$\gamma(t) = (t, t|t|)$로 정한 $\gamma : \mathbb{R} \to \mathbb{R}^2$의 둘째 성분 $t|t|$는 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 반례처럼 $1$번 연속미분가능하지만 $2$번 미분가능하지 않다. 그래서 $\gamma$는 $1$번 연속미분가능하고 $\gamma'(t) = (1, 2|t|)$이지만 $2$번 연속미분가능하지 않다. 첫째 성분이 아무리 매끄러워도 성분 하나가 차수를 정한다.
:::

:::counterexample[$0$을 지나는 곡선의 노름]
$\gamma(t) = (t, 0)$으로 정한 $\gamma : \mathbb{R} \to \mathbb{R}^2$는 모든 $k$에서 $k$번 연속미분가능하지만 $\lVert \gamma(t) \rVert = |t|$이고, 이 실함수는 $0$에서 미분가능하지 않다. $\gamma(0) = 0_{\mathbb{R}^2}$이므로 (2)의 (iii)의 가정이 성립하지 않는다.
:::

## 확인 질문

:::check[$\gamma$가 $3$번 연속미분가능하면 $\gamma'$은 몇 번 연속미분가능한가?]
(1)의 (ii)를 $k = 2$로 쓰면 $\gamma'$은 $2$번 연속미분가능하고 $(\gamma')'' = \gamma^{(3)}$이다.
:::

:::check[(4)의 (ii)에서 $\gamma$가 연속이기만 하면($k = 0$) $\zeta$는 어떤 곡선인가?]
$\zeta$는 $1$번 연속미분가능, 곧 연속미분가능하고 $\zeta' = \gamma$이다. 연속인 곡선을 적분하면 차수가 하나 올라 연속미분가능한 곡선이 된다.
:::
