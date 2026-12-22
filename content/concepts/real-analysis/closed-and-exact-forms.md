---
title: 닫힌 형식과 완전 형식
title_en: Closed and Exact Forms
aliases: [닫힌 형식, 완전 형식, 닫힌 미분형식, 완전 미분형식, closed form, exact form, closed differential form, exact differential form]
kind: definition
field: real-analysis
msc: ["58A10", "26B12"]
level: undergrad
summary: 외미분이 0 인 미분형식을 닫힌 형식, 연속미분가능한 형식의 외미분인 형식을 완전 형식이라 한다. 두 성질이 일차결합과 쐐기곱, 당김, 제한에서 어떻게 유지되는지 보이고, 1-형식에서는 회전이 없는 벡터장과 퍼텐셜을 갖는 벡터장에 해당함을 증명한다. 0-형식이 닫힌 것은 점마다 그 둘레에서 상수라는 뜻이다.
requires: [open-ball, connected-space, euclidean-metric-on-rn, open-set-in-metric-space, partial-derivative, continuously-differentiable-map, jacobian-matrix, zero-derivative-on-connected-open-set, vector-field-and-line-integral, potential-of-a-vector-field, curl-free-vector-field, star-shaped-open-set-in-rn, k-times-continuously-differentiable, wedge-product-properties, differential-form, exterior-derivative, rules-for-the-exterior-derivative, pullback-of-a-form, pullback-commutes-with-exterior-derivative, vector-fields-and-forms]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 2절 뒤의 Exercise 2, p.6; 2. Stokes’ Theorem, 2절 뒤의 Exercise 8, p.16; 5. de Rham Cohomology, 1. Closed and exact forms, p.33–34, 2. Pullbacks in Cohomology, p.34–35"
    checked: original
    note: "출처는 다양체 위의 매끄러운 형식에서 닫힌 형식과 완전 형식을 정의한다. 완전 형식은 닫혀 있다는 것, 닫힌 0-형식은 국소 상수라는 것, n-형식은 늘 닫혀 있다는 것(p.33), 닫힌 형식과 완전 형식의 쐐기곱(p.33–34), 당김이 두 성질을 지킨다는 것(p.34–35)이 이 항목의 (1), (6), (7), (2), (4)의 (i)에 해당한다. 출처는 형식이 매끄러운 경우만 다루므로 완전 형식이면 바로 닫혀 있다고 하지만, 이 항목은 η 가 한 번 연속미분가능하기만 해도 완전 형식이라 하므로 (1)에 두 번 연속미분가능하다는 가정을 둔다. 출처는 k = 0 이면 형식 0 도 완전하다고 하고, 이 항목은 0-형식에 이 말을 쓰지 않는다. 확인 질문 '직선 위의 1-형식'은 p.34 의 X = R 인 예와 겹친다. 예시 '조각마다 다른 상수인 닫힌 0-형식'은 p.33 이 닫힌 0-형식을 연결 성분마다 상수인 함수라고 적는 것의 예이다. 1장의 Exercise 2 도 두 낱말을 정의한다. 2장의 Exercise 8 은 원점을 뺀 ℝ³ 에서 닫혔지만 완전하지 않은 2-형식을 다룬다."
  - ref: chen-napkin
    loc: "Differential forms 장, Closed and exact forms 절, tex/diffgeo/forms.tex:706–717; Integrating differential forms 장, 연습문제, tex/diffgeo/stokes.tex:899–909"
    checked: original
    note: "닫힌 형식과 완전 형식의 정의가 있고, 완전 형식이 닫혀 있다는 것은 독자에게 묻는 문제로 둔다. 출처는 k = 0 이면 α = 0 일 때만 완전하다고 정한다. stokes.tex 의 899–909행은 완전 형식을 다시 정의하고, 평면의 완전 1-형식을 동심원 둘을 따라 적분한 값이 같음을 보이라고 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $k$, $l$은 $0$ 이상인 정수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 $U$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다. 형식과 그 연산, 제한 $\omega|_W$, 연속인 형식과 $r$번 연속미분가능한 형식은 [[differential-form|미분형식]]의 것이고, 외미분은 [[exterior-derivative|외미분]], 당김 $\varphi^*\omega$는 [[pullback-of-a-form|형식의 당김]]의 것이다. 벡터장 $F$의 일 형식 ${\operatorname{wk}_F}$와 유량 형식 ${\operatorname{fl}_F}$, 발산 $\operatorname{div} F$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. $B(x, r)$는 [[open-ball|열린 공]]이다.

**닫힌 형식.** $U$ 위의 연속미분가능한 $k$-형식 $\omega$가 $d\omega = 0$을 만족하면 $\omega$를 **닫힌 형식**(closed form)이라 한다.

**완전 형식.** $k \ge 1$이라 하자. $U$ 위의 $k$-형식 $\omega$에 대하여 $U$ 위의 연속미분가능한 $(k - 1)$-형식 $\eta$가 있어 $\omega = d\eta$이면 $\omega$를 $U$ 위의 **완전 형식**(exact form)이라 한다. $0$-형식에는 이 말을 쓰지 않는다. 외미분의 (1)에 의해 완전 형식은 연속이지만, 연속미분가능하다고는 하지 않는다.

닫힌 형식의 "닫힌"은 닫힌집합의 "닫힌"과 관계가 없다.

다음이 성립한다.

1. (두 번 연속미분가능한 형식의 외미분) $\eta$가 $U$ 위의 두 번 연속미분가능한 형식이면 $d\eta$는 완전 형식이고 닫힌 형식이다.
2. (일차결합과 쐐기곱) $c$가 실수라 하자.
   - (i) $\omega$, $\omega'$이 $U$ 위의 닫힌 $k$-형식이면 $c\,\omega + \omega'$도 닫힌 형식이다. $k \ge 1$이고 $\omega$, $\omega'$이 $U$ 위의 완전 $k$-형식이면 $c\,\omega + \omega'$도 완전 형식이다.
   - (ii) $\omega$가 $U$ 위의 닫힌 $k$-형식이고 $\omega'$이 $U$ 위의 닫힌 $l$-형식이면 $\omega \wedge \omega'$은 닫힌 형식이다.
   - (iii) $\alpha$가 $U$ 위의 닫힌 $k$-형식이고 $l \ge 1$이며 $\beta$가 $U$ 위의 완전 $l$-형식이면 $\alpha \wedge \beta$와 $\beta \wedge \alpha$는 완전 형식이다. 더 자세히, $\eta$가 연속미분가능하고 $\beta = d\eta$이면
     $$
     \alpha \wedge \beta = d\bigl((-1)^k\,\alpha \wedge \eta\bigr)
     $$
     이다.
3. (같은 외미분을 갖는 형식) $\eta$, $\eta'$이 $U$ 위의 연속미분가능한 $k$-형식이면, $d\eta = d\eta'$인 것은 정확히 $\eta' - \eta$가 닫힌 형식일 때이다.
4. (당김과 제한)
   - (i) $m$이 자연수, $W$가 $\mathbb{R}^m$의 열린집합이고 $\varphi : W \to \mathbb{R}^n$이 $\varphi(W) \subseteq U$인 두 번 연속미분가능한 사상이라 하자. $\omega$가 닫힌 형식이면 $\varphi^*\omega$도 닫힌 형식이고, $\omega$가 완전 형식이면 $\varphi^*\omega$도 완전 형식이다. $\omega$가 닫힌 $0$-형식이거나 완전 $1$-형식일 때는 $\varphi$가 연속미분가능하기만 하면 된다.
   - (ii) $W \subseteq U$가 열린집합이면, $\omega$가 닫힌 형식일 때 $\omega|_W$는 닫힌 형식이고, $\omega$가 $U$ 위의 완전 형식일 때 $\omega|_W$는 $W$ 위의 완전 형식이다.
   - (iii) $U$ 위의 연속미분가능한 $k$-형식 $\omega$가 닫힌 형식인 것은 정확히 모든 $x \in U$에 대하여 $x \in V \subseteq U$이고 $\omega|_V$가 닫힌 형식인 열린집합 $V$가 있을 때이다.
5. ($1$-형식) $F$가 $U$ 위의 [[vector-field-and-line-integral|벡터장]]이라 하자. $U$ 위의 연속인 $1$-형식은 모두 이런 $F$의 ${\operatorname{wk}_F}$이다.
   - (i) ${\operatorname{wk}_F}$가 $U$ 위의 완전 형식인 것은 정확히 $F$가 [[potential-of-a-vector-field|퍼텐셜]]을 가질 때이다. 이때 연속미분가능한 함수 $g : U \to \mathbb{R}$가 $dg = {\operatorname{wk}_F}$를 만족하는 것은 정확히 $g$가 $F$의 퍼텐셜일 때이다.
   - (ii) $F$가 연속미분가능하면, ${\operatorname{wk}_F}$가 닫힌 형식인 것은 정확히 $F$가 [[curl-free-vector-field|회전이 없는 벡터장]]일 때이다.
   - (iii) 연속미분가능한 완전 $1$-형식은 닫힌 형식이다.
6. ($0$-형식) 함수 $f : U \to \mathbb{R}$에 대하여 다음 둘은 같다.
   - (가) $f$는 닫힌 $0$-형식이다. 곧 $f$는 연속미분가능하고 $df = 0$이다.
   - (나) 모든 $x \in U$에 대하여, $B(x, r) \subseteq U$이고 $f$가 $B(x, r)$에서 상수인 실수 $r > 0$이 있다.

   이때 $B(x, r) \subseteq U$인 모든 $r > 0$에서 $f$는 $B(x, r)$에서 상수이고, $U$가 [[connected-space|연결 부분집합]]이면 $f$는 $U$에서 상수이다.
7. ($k \ge n$과 $k = n - 1$) $k \ge n$이면 $U$ 위의 연속미분가능한 $k$-형식은 모두 닫힌 형식이다. $F$가 $U$ 위의 연속미분가능한 벡터장이면, $(n - 1)$-형식 ${\operatorname{fl}_F}$가 닫힌 형식인 것은 정확히 $\operatorname{div} F = 0$일 때이다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open. A continuously differentiable $k$-form $\omega$ on $U$ is **closed** if $d\omega = 0$. For $k \ge 1$, a $k$-form $\omega$ on $U$ is **exact** on $U$ if $\omega = d\eta$ for some continuously differentiable $(k-1)$-form $\eta$ on $U$; the word is not used for $0$-forms. (1) If $\eta$ is twice continuously differentiable, then $d\eta$ is exact and closed. (2) Linear combinations of closed forms of the same degree are closed, and likewise for exact forms; the wedge product of closed forms is closed; if $\alpha$ is a closed $k$-form and $\beta = d\eta$ is exact, then $\alpha \wedge \beta = d((-1)^k \alpha \wedge \eta)$ and $\beta \wedge \alpha$ are exact. (3) For continuously differentiable $\eta, \eta'$, $d\eta = d\eta'$ if and only if $\eta' - \eta$ is closed. (4) Pullbacks by twice continuously differentiable maps preserve closedness and exactness (for closed $0$-forms and exact $1$-forms once continuously differentiable is enough); so do restrictions to open subsets; closedness is a local property. (5) For a vector field $F$, ${\operatorname{wk}_F}$ is exact if and only if $F$ has a potential, and $dg = {\operatorname{wk}_F}$ if and only if $g$ is a potential of $F$; for continuously differentiable $F$, ${\operatorname{wk}_F}$ is closed if and only if $F$ is curl-free; a continuously differentiable exact $1$-form is closed. (6) A function $f$ on $U$ is a closed $0$-form if and only if every $x \in U$ has a ball $B(x, r) \subseteq U$ on which $f$ is constant; then $f$ is constant on every ball contained in $U$, and on $U$ if $U$ is connected. (7) Every continuously differentiable $k$-form with $k \ge n$ is closed, and for continuously differentiable $F$ the $(n-1)$-form ${\operatorname{fl}_F}$ is closed if and only if $\operatorname{div} F = 0$.
:::

## 직관

형식 $\omega$가 주어졌을 때 $\omega = d\eta$인 $\eta$를 찾는 것은 원시함수를 찾는 일을 넓힌 것입니다. $1$-형식이면 퍼텐셜을 찾는 문제이고, $\mathbb{R}^3$의 $2$-형식이면 컬이 정해진 벡터장을 찾는 문제입니다. 두 번 연속미분가능한 $\eta$를 두 번 외미분하면 $0$이므로, 그런 $\eta$가 있으려면 $d\omega = 0$이어야 합니다. 그래서 $\eta$를 찾기 전에 $\omega$를 한 번 외미분해 봅니다.

두 성질은 종류가 다릅니다. 닫힌 형식인지는 점마다 편도함수를 계산해 알 수 있고, (4)의 (iii)처럼 작은 열린집합마다 확인하면 됩니다. 완전 형식인지는 $U$ 전체에서 정의된 $\eta$가 있는지를 묻습니다. 그래서 완전 형식에는 늘 "$U$ 위의"를 붙여 생각해야 합니다. 같은 식으로 적힌 형식이라도 더 작은 열린집합으로 제한하면 완전 형식이 될 수 있습니다.

(1)에서 $\eta$가 두 번 연속미분가능하다고 한 데는 까닭이 있습니다. 완전 형식의 정의에서 $\eta$는 한 번만 연속미분가능하면 되고, 그때 $d\eta$는 연속이기만 할 수 있어 $d(d\eta)$라는 말에 뜻이 없을 수 있습니다. $1$-형식에서는 (5)의 (iii)이 이 차이를 메웁니다. $dg$가 연속미분가능하면 $g$는 저절로 두 번 연속미분가능하기 때문입니다.

닫힌 $0$-형식은 원시함수를 말할 때의 "상수만큼의 차이"에 해당합니다. (3)을 $k = 0$에 쓰면, 외미분이 같은 두 함수의 차는 닫힌 $0$-형식이라는 말이 됩니다. (6)의 (나)를 만족하는 함수를 [[locally-constant-function|국소 상수 함수]]라 합니다. $U$가 여러 조각으로 나뉘어 있으면 조각마다 다른 상수일 수 있습니다.

"완전"이라는 말은 수학의 여러 곳에서 다른 뜻으로 쓰입니다. 이 강의에서는 "완전 형식"이라는 한 덩어리 말로만 씁니다.

## 증명

:::idea
(1)–(4)는 외미분의 선형성, 곱의 규칙, 두 번 외미분하면 $0$이라는 것, 당김과의 교환을 정의에 넣은 것이다. (5)와 (7)은 벡터장의 말로 옮긴 것이고, (6)은 도함수가 $0$인 함수가 공 위에서 상수라는 정리이다.
:::

:::hint
(2)의 (iii)에서는 $d(\alpha \wedge \eta)$를 곱의 규칙으로 펼치고 $d\alpha = 0$을 쓴다.
:::

:::proof
"외미분 ($n$)", "규칙 ($n$)", "교환 ($n$)", "벡터장 ($n$)"은 차례로 [[exterior-derivative|외미분]], [[rules-for-the-exterior-derivative|외미분의 규칙]], [[pullback-commutes-with-exterior-derivative|당김과 외미분의 교환]], [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 번호이다.

**(1)** $\eta$는 연속미분가능하므로([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (ii)를 계수함수에 쓴다) $d\eta$는 완전 형식이다. 규칙 (2)에 의해 $d\eta$는 연속미분가능하고 $d(d\eta) = 0$이다.

**(2)** (i) 미분형식의 (2)의 (i)에 의해 연속미분가능한 형식의 일차결합은 연속미분가능하다. 외미분 (3)에 의해 $d(c\,\omega + \omega') = c\,d\omega + d\omega'$이므로 앞부분이 나온다. $\omega = d\eta$, $\omega' = d\eta'$이면 $c\,\omega + \omega' = d(c\,\eta + \eta')$이다. (ii) 규칙 (1)에 의해 $\omega \wedge \omega'$은 연속미분가능하고 $d(\omega \wedge \omega') = d\omega \wedge \omega' + (-1)^k\,\omega \wedge d\omega' = 0$이다. (iii) $\alpha \wedge \eta$는 연속미분가능한 $(k + l - 1)$-형식이고 $d\alpha = 0$이므로 규칙 (1)에 의해
$$
\begin{aligned}
d(\alpha \wedge \eta) &= d\alpha \wedge \eta + (-1)^k\,\alpha \wedge d\eta \\
&= (-1)^k\,\alpha \wedge \beta
\end{aligned}
$$
이다. 양변에 $(-1)^k$을 곱하고 외미분 (3)을 쓰면 진술의 등식이다. $k + l \ge 1$이므로 $\alpha \wedge \beta$는 완전 형식이다. [[wedge-product-properties|쐐기곱의 성질]]을 점마다 쓴 미분형식의 (2)의 (iii)에 의해 $\beta \wedge \alpha = (-1)^{kl}\,\alpha \wedge \beta$이고, 이것은 (i)에 의해 완전 형식이다($\omega' = 0 = d0$으로 둔다).

**(3)** 외미분 (3)에 의해 $d(\eta' - \eta) = d\eta' - d\eta$이다.

**(4)** (i) $\omega$가 닫힌 형식이면 교환 (3)의 (i)에 의해 $d(\varphi^*\omega) = 0$이고, 이때 $\varphi^*\omega$가 연속미분가능하다는 것은 교환 (1), (2)에 있다. $\omega = d\eta$이고 $\eta$가 연속미분가능하면 교환 (3)의 (ii)에 의해 $\varphi^*\omega$는 연속미분가능한 형식 $\varphi^*\eta$의 외미분이다. $\omega$가 완전 $1$-형식이면 $\eta$는 함수이므로 $\varphi$가 연속미분가능할 때 교환 (1)에 의해 $\varphi^*\omega = d(\eta \circ \varphi)$이다. 닫힌 $0$-형식에 대해서는 교환 (3)의 (i)에 들어 있다. (ii) 미분형식의 (4)에 의해 제한은 연속미분가능성을 지키고, 외미분 (3)에 의해 $d(\omega|_W) = (d\omega)|_W$이고 $\omega = d\eta$이면 $\omega|_W = d(\eta|_W)$이다. (iii) 닫힌 형식이면 $V = U$로 둔다. 거꾸로 $x \in U$와 그런 $V$가 있으면 $d\omega(x) = d(\omega|_V)(x) = 0$이다. $x$가 아무 점이므로 $d\omega = 0$이다.

**(5)** 벡터장 (1)의 (i), (ii)에 의해 연속인 $1$-형식은 꼭 하나의 연속인 사상 $F$의 ${\operatorname{wk}_F}$이다. (i) 벡터장 (2)에 의해 연속미분가능한 $g$에 대하여 $dg = {\operatorname{wk}_F}$와 "$g$는 $F$의 퍼텐셜이다"는 같은 말이고, 퍼텐셜은 정의에 의해 연속미분가능하다. (ii) 벡터장 (1)의 (ii)에 의해 ${\operatorname{wk}_F}$는 연속미분가능하고, 벡터장 (5)의 (i)이 나머지이다. (iii) ${\operatorname{wk}_F}$가 연속미분가능한 완전 형식이면 $F$도 연속미분가능하고 (i)에 의해 퍼텐셜을 갖는다. [[curl-free-vector-field|회전이 없는 벡터장]]의 (3)에 의해 $F$는 회전이 없으므로 (ii)에 의해 ${\operatorname{wk}_F}$는 닫힌 형식이다.

**(6)** (가)를 가정하고 $x \in U$, $r > 0$, $B(x, r) \subseteq U$라 하자. $df = 0$이면 $U$의 모든 점에서 $f$의 편도함수는 모두 $0$이고, [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $f$의 벡터는 $0$이다. $B(x, r)$는 연결 열린집합이므로([[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (1), (2)) [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (4)에 의해 $f$는 $B(x, r)$에서 상수이다. $U$가 열린집합이므로 그런 $r$가 적어도 하나 있고, (나)와 "이때"의 앞부분이 나온다. $U$가 연결 부분집합이면 같은 (4)를 $U$에 쓴다.

(나)를 가정하자. $x \in U$이고 $B(x, r)$에서 $f$가 상수이면, [[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (iii)과 (6)의 (i)에 의해 모든 $j$에서 $\partial_jf(x)$가 있고 $0$이다. 그러므로 모든 $\partial_jf$는 값이 $0$인 상수함수여서 연속이고, [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $f$는 연속미분가능하며 $df = \sum_j (\partial_jf)\,dx_j = 0$이다.

**(7)** 앞부분은 외미분 (4)이다. 뒷부분은 벡터장 (3)에 의해 $d({\operatorname{fl}_F}) = (\operatorname{div} F)\,dx_1 \wedge \cdots \wedge dx_n$이고, 미분형식의 (1)의 (iii)에 의해 이것이 $0$인 것은 정확히 $\operatorname{div} F = 0$일 때이기 때문이다. ${\operatorname{fl}_F}$가 연속미분가능하다는 것은 벡터장 (1)의 (ii)이다.
:::

## 예시와 반례

:::example[닫힌 1-형식 둘의 쐐기곱]
$\mathbb{R}^3$에서 $\alpha = dx_1 + 2x_2\,dx_2$와 $\beta = x_3\,dx_2 + x_2\,dx_3$을 봅시다. $d\alpha = 0$이고 $\beta = d(x_2x_3)$입니다. (2)의 (iii)에 의해 $\alpha \wedge \beta = d(-x_2x_3\,\alpha)$입니다. 직접 펼치면
$$
\begin{aligned}
&\alpha \wedge \beta \\
&\quad = x_3\,dx_1 \wedge dx_2 + x_2\,dx_1 \wedge dx_3 \\
&\qquad + 2x_2^2\,dx_2 \wedge dx_3
\end{aligned}
$$
이고, $-d(x_2x_3) \wedge \alpha$를 펼쳐도 같은 식이 나옵니다.
:::

:::example[조각마다 다른 상수인 닫힌 0-형식]
$U = \{x \in \mathbb{R}^2 : x_2 \ne 0\}$에서 $x_2 > 0$이면 $f(x) = 1$, $x_2 < 0$이면 $f(x) = -1$이라 합시다. $x \in U$이면 $B(x, |x_2|) \subseteq U$이고 $f$는 그 공에서 상수이므로, (6)에 의해 $f$는 닫힌 $0$-형식입니다. $f$는 $U$에서 상수가 아닙니다. $U$가 연결 부분집합이 아니기 때문에 가능한 일입니다.
:::

:::counterexample[닫힌 형식에 함수를 곱하기]
$\mathbb{R}^2$에서 $dx_2$는 닫힌 형식이지만 $x_1\,dx_2$는 $d(x_1\,dx_2) = dx_1 \wedge dx_2 \ne 0$이므로 닫힌 형식이 아닙니다. (2)의 (ii)에서 $\omega$가 함수일 때도 닫힌 형식이라는 가정이 필요합니다. 닫힌 $0$-형식 $f$를 곱하는 것은 점마다 그 둘레에서 상수배를 하는 것입니다.
:::

:::counterexample[연속미분가능하지 않은 완전 형식]
$\mathbb{R}^2$에서 $g(x) = x_1|x_1|$이라 하면 $\partial_1g(x) = 2|x_1|$, $\partial_2g = 0$이므로 $g$는 연속미분가능하고 $dg = 2|x_1|\,dx_1$은 완전 형식입니다. 그런데 계수 $2|x_1|$은 $x_1 = 0$인 점에서 편미분가능하지 않으므로 $dg$에는 외미분이 정의되지 않습니다. 이 형식은 완전 형식이지만 정의에 의해 닫힌 형식은 아닙니다.
:::

## 확인 질문

:::check[닫힌 형식인지 먼저 보기]
$\mathbb{R}^2$ 위의 $\omega = x_2^2\,dx_1 + x_1x_2\,dx_2$는 어떤 연속미분가능한 함수 $g$의 외미분입니까?

**답.** 아닙니다. $d\omega = (\partial_1(x_1x_2) - \partial_2(x_2^2))\,dx_1 \wedge dx_2 = -x_2\,dx_1 \wedge dx_2 \ne 0$이므로 $\omega$는 닫힌 형식이 아닙니다. $\omega$는 연속미분가능하므로 완전 형식이면 (5)의 (iii)에 의해 닫힌 형식이어야 합니다.
:::

:::check[직선 위의 1-형식]
$U$가 $\mathbb{R}^1$의 열린집합이면 $U$ 위의 연속미분가능한 $1$-형식은 닫힌 형식입니까? $U$ 위의 닫힌 $0$-형식은 늘 상수입니까?

**답.** 앞의 것은 그렇습니다. $k = n = 1$인 (7)입니다. 뒤의 것은 아닙니다. $U$가 서로 떨어진 두 열린구간에 해당하는 집합이면 두 구간에서 서로 다른 값을 갖는 함수도 닫힌 $0$-형식입니다. $U$가 연결 부분집합이면 (6)에 의해 상수입니다.
:::
