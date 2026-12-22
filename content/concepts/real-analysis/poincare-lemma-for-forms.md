---
title: 미분형식의 푸앵카레 보조정리
title_en: Poincaré Lemma for Differential Forms
aliases: [미분형식의 푸앵카레 보조정리, 닫힌 형식의 푸앵카레 보조정리, 선분을 따라 적분한 형식, Poincaré lemma for forms, Poincare lemma, cone operator]
kind: theorem
field: real-analysis
msc: ["58A10", "26B12"]
level: undergrad
summary: 점 p 에 대해 별 모양인 열린집합 위에서 k-형식을 p 에서 나오는 선분을 따라 적분해 (k − 1)-형식을 만든다. 연속미분가능한 형식은 이것의 외미분과 외미분한 것의 적분을 더한 것과 같고, 따라서 k 가 1 이상인 닫힌 k-형식은 완전 형식이다. k = 1 이면 벡터장의 푸앵카레 보조정리와 같은 말이다.
requires: [open-ball, power-function-is-continuous, derivative-of-power, derivative-rules, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, fundamental-theorem-of-calculus-first-form, euclidean-metric-on-rn, open-set-in-metric-space, standard-basis, continuity-of-maps-into-rn, partial-derivative, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, star-shaped-open-set-in-rn, poincare-lemma, alternating-form, forms-on-r3-and-cross-product, differential-form, exterior-derivative, vector-fields-and-forms, closed-and-exact-forms, parameter-integral-on-an-open-set]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "5. de Rham Cohomology, 3. Integration over a fiber and the Poincare Lemma, Theorem 3.1, p.35–36, Theorem 3.2, Exercise 2, Exercise 6, p.37; 1. Forms on Rn, 2절 뒤의 Exercise 2, p.6"
    checked: original
    note: "출처의 Theorem 3.2 는 ℝⁿ 이나 그것과 미분동형인 다양체 위에서 1차 이상의 닫힌 형식이 모두 완전하다고 진술하고, 증명은 Theorem 3.1 의 따름이다. Theorem 3.1 의 증명은 ℝ × X 위의 형식에서 dt 가 든 부분을 t 로 적분하는 연산 P 를 만들고 1 − π*s₀* = dP + Pd 를 계산한다. 이 항목은 별 모양 열린집합 위에서 기준점으로 가는 선분을 따라 바로 적분하고, 같은 꼴의 등식 (2)를 좌표 없는 외미분의 식과 미적분의 기본정리로 증명한다. 출처의 형식은 매끄럽고, 이 항목은 필요한 만큼의 미분가능성을 (1)에서 따로 본다. 확인 질문 '직선 위에서 (5)'는 p.34 의 X = R 인 예와 겹친다. 5장의 Exercise 2 는 ℝ³ 에서 벡터장이 그래디언트인 것이 컬이 0 인 것과 같다는 것이고 (4)에서 U = ℝ³ 인 경우이다. Exercise 6 은 ℝⁿ 이 한 점으로 변형 수축되는 것으로 같은 정리를 다시 얻는다. 반례 '원점을 뺀 직선 위의 0-형식'은 p.33 의 닫힌 0-형식은 국소 상수라는 말의 예이다."
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.1소절 Path independent integrals, Definition 9.3.5, p.86, Theorem 9.3.6 과 그 증명, p.87"
    checked: original
    note: "k = 1 인 경우이다. 출처의 증명은 기준점 p 에서 x 로 가는 경로 (1 − t)p + tx 를 따라 1-형식을 적분하고 적분 기호 아래에서 미분한 뒤 t 에 대한 도함수로 묶는다. (2)의 증명은 이 계산을 k-형식으로 넓힌 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $k$는 $0$ 이상인 정수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, $U$는 점 $p \in U$에 대해 별 모양인 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다([[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]). $x \in U$, $t \in [0, 1]$에 대하여
$$
x_t = (1 - t)p + tx
$$
로 쓴다. 별 모양의 정의에 의해 $x_t \in U$이고, $x_0 = p$, $x_1 = x$이다. 형식과 계수함수, 연속인 형식, $r$번 연속미분가능한 형식은 [[differential-form|미분형식]], 외미분은 [[exterior-derivative|외미분]], 닫힌 형식과 완전 형식은 [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 것이다. 끼워 넣기 $u \lrcorner \alpha$는 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]], 벡터장의 두 형식 ${\operatorname{wk}_F}$, ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다.

**형식 $\operatorname{K}_p\omega$.** $k \ge 1$이고 $\omega$가 $U$ 위의 연속인 $k$-형식이라 하자. $x \in U$와 $v_2, \dots, v_k \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
&(\operatorname{K}_p\omega)(x)(v_2, \dots, v_k) \\
&\ = \int_0^1 t^{k-1} \\
&\qquad \cdot \omega(x_t)(x - p, v_2, \dots, v_k)\,dt
\end{aligned}
$$
로 정한다. $k = 1$이면 넣을 벡터가 없고 $(\operatorname{K}_p\omega)(x) = \int_0^1 \omega(x_t)(x - p)\,dt$이다. 아래 (1)에 의해 $\operatorname{K}_p\omega$는 $U$ 위의 $(k - 1)$-형식이다. $0$-형식에는 $\operatorname{K}_p$를 정의하지 않는다.

다음이 성립한다.

1. (잘 정해짐과 매끄러움) $k \ge 1$이고 $\omega$, $\omega'$이 $U$ 위의 연속인 $k$-형식이라 하자.
   - (i) 위의 피적분함수는 $t$의 연속함수이고, $\operatorname{K}_p\omega$는 $U$ 위의 $(k - 1)$-형식이다. $(\operatorname{K}_p\omega)(p) = 0$이고, $c$가 실수이면 $\operatorname{K}_p(c\,\omega + \omega') = c\operatorname{K}_p\omega + \operatorname{K}_p\omega'$이다.
   - (ii) $\operatorname{K}_p\omega$는 연속이다. $r$이 자연수이고 $\omega$가 $r$번 연속미분가능하면 $\operatorname{K}_p\omega$도 $r$번 연속미분가능하다.
2. (등식) $\omega$가 $U$ 위의 연속미분가능한 $k$-형식이라 하자.
   - (i) $k \ge 1$이면
     $$
     d(\operatorname{K}_p\omega) + \operatorname{K}_p(d\omega) = \omega
     $$
     이다.
   - (ii) $k = 0$이면 모든 $x \in U$에서 $\operatorname{K}_p(d\omega)(x) = \omega(x) - \omega(p)$이다.
3. (**푸앵카레 보조정리**) $k \ge 1$이고 $\omega$가 $U$ 위의 닫힌 $k$-형식이면
   $$
   \omega = d(\operatorname{K}_p\omega)
   $$
   이다. 따라서 별 모양 열린집합 위에서 $k \ge 1$인 닫힌 $k$-형식은 모두 완전 형식이다. 이때 $U$ 위의 연속미분가능한 $(k - 1)$-형식 $\eta$가 $d\eta = \omega$를 만족하는 것은 정확히 $\eta - \operatorname{K}_p\omega$가 닫힌 형식일 때이다.
4. ($k = 1$) $F$가 $U$ 위의 연속미분가능한 벡터장이면 모든 $x \in U$에서
   $$
   \begin{aligned}
   &\operatorname{K}_p({\operatorname{wk}_F})(x) \\
   &\quad = \int_0^1 \langle F(x_t), x - p \rangle\,dt
   \end{aligned}
   $$
   이다. $F$가 회전이 없으면 이 함수는 [[poincare-lemma|푸앵카레 보조정리]]의 (1)의 퍼텐셜 $g$이다. $k = 1$일 때 (3)은 그 항목의 (2)에서 "회전이 없으면 퍼텐셜을 갖는다"와 같은 말이다.
5. ($k = n$) $f : U \to \mathbb{R}$가 연속이고 $\omega = f\,dx_1 \wedge \cdots \wedge dx_n$이면, $G : U \to \mathbb{R}^n$을
   $$
   \begin{aligned}
   &G(x) \\
   &\ = \Bigl(\int_0^1 t^{n-1}f(x_t)\,dt\Bigr)(x - p)
   \end{aligned}
   $$
   로 정할 때 $\operatorname{K}_p\omega = {\operatorname{fl}_G}$이다. $f$가 연속미분가능하면 $\omega = d({\operatorname{fl}_G})$이고 $\operatorname{div} G = f$이다. 따라서 별 모양 열린집합 위의 연속미분가능한 $n$-형식은 모두 완전 형식이고, 연속미분가능한 함수는 모두 어떤 연속미분가능한 벡터장의 발산이다.
6. (작은 공 위에서) $V$가 $\mathbb{R}^n$의 열린집합이고($V$는 별 모양이 아니어도 된다) $k \ge 1$이며 $\omega$가 $V$ 위의 닫힌 $k$-형식이라 하자. $x \in V$, $r > 0$이고 [[open-ball|열린 공]] $B(x, r)$가 $V$의 부분집합이면 $\omega|_{B(x, r)}$는 $B(x, r)$ 위의 완전 형식이다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open and star-shaped with respect to $p \in U$, and write $x_t = (1-t)p + tx$. For $k \ge 1$ and a continuous $k$-form $\omega$ on $U$ put
$$
\begin{aligned}
&(\operatorname{K}_p\omega)(x)(v_2, \dots, v_k) \\
&\ = \int_0^1 t^{k-1} \\
&\qquad \cdot \omega(x_t)(x - p, v_2, \dots, v_k)\,dt.
\end{aligned}
$$
(1) $\operatorname{K}_p\omega$ is a continuous $(k-1)$-form on $U$, depends linearly on $\omega$, vanishes at $p$, and is $r$ times continuously differentiable if $\omega$ is. (2) If $\omega$ is continuously differentiable and $k \ge 1$, then $d(\operatorname{K}_p\omega) + \operatorname{K}_p(d\omega) = \omega$; for $k = 0$, $\operatorname{K}_p(d\omega)(x) = \omega(x) - \omega(p)$. (3) (**Poincaré lemma**) If $k \ge 1$ and $\omega$ is closed, then $\omega = d(\operatorname{K}_p\omega)$. Hence every closed $k$-form with $k \ge 1$ on a star-shaped open set is exact, and $d\eta = \omega$ holds exactly when $\eta - \operatorname{K}_p\omega$ is closed. (4) For $k = 1$ and $\omega = {\operatorname{wk}_F}$ with $F$ curl-free, $\operatorname{K}_p\omega$ is the potential of $F$ given by the Poincaré lemma for vector fields. (5) For $\omega = f\,dx_1 \wedge \cdots \wedge dx_n$ with $f$ continuous, $\operatorname{K}_p\omega = {\operatorname{fl}_G}$ with $G(x) = \bigl(\int_0^1 t^{n-1}f(x_t)\,dt\bigr)(x - p)$; if $f$ is continuously differentiable, then $\operatorname{div} G = f$. So on a star-shaped open set every continuously differentiable $n$-form is exact. (6) If $\omega$ is a closed $k$-form with $k \ge 1$ on an arbitrary open set $V$ and $B(x, r) \subseteq V$, then the restriction of $\omega$ to $B(x, r)$ is exact.
:::

## 직관

벡터장의 퍼텐셜은 기준점 $p$에서 $x$까지의 선분을 따라 벡터장을 적분해 만들었습니다. $k$-형식에서도 같은 선분을 씁니다. 벡터 $v_2, \dots, v_k$가 $x$에서 펼치는 작은 조각을 $p$와 이으면 $p$를 꼭짓점으로 하는 뿔 모양이 생깁니다. $\operatorname{K}_p\omega$는 이 뿔 위에서 $\omega$를 잰 양입니다. 첫째 자리의 $x - p$는 선분의 방향이고, $t^{k-1}$은 $x_t$에서 자른 조각의 변 $k - 1$개가 $t$배로 줄어든 것을 셉니다. $tv_2, \dots, tv_k$를 넣은 값에서 $t$를 앞으로 꺼낸 것입니다.

등식 (2)는 미적분의 기본정리 하나입니다. $t^k\omega(x_t)(v_1, \dots, v_k)$를 $t = 0$부터 $1$까지 따라가면 $0$에서 시작해 $\omega(x)(v_1, \dots, v_k)$로 끝납니다. 시작값이 $0$인 것은 $k \ge 1$이라 조각이 $p$에서 한 점으로 줄어들기 때문입니다. $k = 0$이면 줄어들 변이 없어 $\omega(p)$가 남습니다. 그래서 (2)는 $k = 0$을 따로 적고, (3)에는 $k \ge 1$이라는 조건이 붙습니다.

$\operatorname{K}_p\omega$의 정의에는 $\omega$의 연속만 있으면 됩니다. 그래서 $\omega$가 한 번만 연속미분가능해 $d\omega$가 연속이기만 할 때도 $\operatorname{K}_p(d\omega)$에 뜻이 있습니다. 또 $\operatorname{K}_p\omega$는 $\omega$와 같은 횟수만큼 미분가능할 뿐 한 번 더 미분가능하다고는 말하지 않습니다. $k = 1$이고 $\omega$가 닫힌 형식이면 $\operatorname{K}_p\omega$는 퍼텐셜이라서 두 번 연속미분가능하지만, $k \ge 2$에서는 그렇지 않을 수 있습니다. $\mathbb{R}^2$에서 $\omega = x_1|x_1|\,dx_1 \wedge dx_2$이면 $\operatorname{K}_0\omega$의 계수 하나는 $-\frac{1}{4}x_1|x_1|x_2$이고, 이것은 두 번 연속미분가능하지 않습니다.

별 모양이라는 가정은 $x_t$가 $U$에 머문다는 데만 쓰이고, 닫힌 형식이라는 가정은 (2)의 둘째 항을 없애는 데만 쓰입니다. (6)에서 보듯 $k \ge 1$이면 어떤 닫힌 $k$-형식도 작은 공에서는 다른 형식의 외미분입니다. 공마다 얻은 것들을 $V$ 전체에서 하나로 맞출 수 있는지는 이 정리가 답하지 않습니다.

## 증명

:::idea
$d(\operatorname{K}_p\omega)$를 계산하면 $x - p$를 미분한 항과 $\omega(x_t)$를 미분한 항이 나온다. 앞의 항 $k$개는 모두 $\omega(x_t)(v_1, \dots, v_k)$이고, 뒤의 항들은 $\operatorname{K}_p(d\omega)$에서 $x - p$가 아닌 방향으로 미분한 항들과 지워진다. 남는 것은 $t^k\omega(x_t)(v_1, \dots, v_k)$의 $t$에 대한 도함수이다.
:::

:::hint
계수함수를 $\sum_j (x_j - p_j)\int_0^1 t^{k-1}\omega[e_j, \dots](x_t)\,dt$로 적으면 적분 기호 아래의 미분은 [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (4)이다.
:::

:::hint
외미분은 좌표 없는 식([[exterior-derivative|외미분]]의 (2)의 (i))으로 계산한다. $x$와 $v_1, \dots, v_k$를 고정하고 $y = x - p$로 쓴다.
:::

:::proof
"형식 ($n$)", "외미분 ($n$)", "매개 ($n$)", "끼움 ($n$)", "편도 ($n$)"은 차례로 [[differential-form|미분형식]], [[exterior-derivative|외미분]], [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]], [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]], [[partial-derivative|편도함수와 방향 미분계수]]의 번호이다. $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다. 함수 $t^m$($m$은 $0$ 이상인 정수)은 $[0, 1]$에서 연속이다([[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (1)). $m = 0$이면 값이 $1$인 상수함수이다. 유한 개의 연속함수의 합의 적분은 [[linearity-of-the-integral|적분의 선형성]]의 (4)를 되풀이해 적분의 합이다.

**(1)** (i) $x \in U$와 $v_2, \dots, v_k$를 고정한다. $t$를 $x_t$로 보내는 함수 $[0, 1] \to \mathbb{R}^n$은 성분이 $t$의 일차식이므로 연속이고([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)), 값이 $U$에 든다. 형식 (3)의 (ii)를 $X = [0, 1]$과 상수 사상 $x - p, v_2, \dots, v_k$에 쓰면 $\omega(x_t)(x - p, v_2, \dots, v_k)$는 $t$의 연속함수이다. 그러므로 피적분함수는 연속이고 [[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)에 의해 적분할 수 있다. $t$마다 피적분함수는 $t^{k-1}\,(x - p) \lrcorner \omega(x_t)$의 $v_2, \dots, v_k$에서의 값이고, 끼움 (1)에 의해 이것은 $(k - 1)$-교대형식이다. 자리마다 선형인 것은 적분의 선형성에 의해, 두 자리가 같을 때 값이 $0$인 것은 [[riemann-integral|리만 적분]]의 (5)에 의해 적분한 뒤에도 성립한다. 따라서 $(\operatorname{K}_p\omega)(x) \in \operatorname{Alt}^{k-1}(\mathbb{R}^n)$이다. $x = p$이면 첫째 자리가 $0$이므로 [[alternating-form|교대형식]]의 (5)의 (i)에 의해 값은 $0$이다. $\omega$에 대한 선형성은 적분의 선형성이다.

(ii) $\theta : [0, 1] \to \mathbb{R}$가 연속함수이고 $f : U \to \mathbb{R}$가 연속일 때, $x$에서의 값이 $\int_0^1 \theta(t)f(x_t)\,dt$인 함수 $U \to \mathbb{R}$를 $S_\theta f$로 쓰자. $r$에 대한 귀납으로, $f$가 $r$번 연속미분가능하면 모든 $\theta$에서 $S_\theta f$가 $r$번 연속미분가능함을 보인다. $r = 0$이면 매개 (4)의 앞부분이다. $r$에서 성립하고 $f$가 $r + 1$번 연속미분가능하면, 매개 (4)에 의해 $S_\theta f$는 연속미분가능하고 $\partial_j(S_\theta f) = S_{\tilde{\theta}}(\partial_jf)$이다. 여기서 $\tilde{\theta}(t) = t\,\theta(t)$이다. $\partial_jf$는 $r$번 연속미분가능하므로 귀납 가정에 의해 $\partial_j(S_\theta f)$도 그렇고, [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (i)에 의해 $S_\theta f$는 $r + 1$번 연속미분가능하다.

$\theta(t) = t^{k-1}$이라 하자. 첫째 자리의 $x - p = \sum_j (x_j - p_j)e_j$를 펼치면 모든 $v_2, \dots, v_k$에서
$$
\begin{aligned}
&(\operatorname{K}_p\omega)[v_2, \dots, v_k](x) \\
&\ = \sum_{j=1}^{n} (x_j - p_j) \\
&\qquad \cdot S_\theta\bigl(\omega[e_j, v_2, \dots, v_k]\bigr)(x)
\end{aligned}
$$
이다. 이 식을 **전개식**이라 부르자. $\omega$가 연속이거나 $r$번 연속미분가능하면 형식 (3)의 (i)에 의해 $\omega[e_j, v_2, \dots, v_k]$가 그렇고, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 전개식의 오른쪽도 그렇다. 다시 형식 (3)의 (i)에 의해 $\operatorname{K}_p\omega$가 그렇다.

**(2)** 외미분 (1)에 의해 $d\omega$는 연속이므로 $\operatorname{K}_p(d\omega)$가 정해진다. $x \in U$와 $v_1, \dots, v_k \in \mathbb{R}^n$을 고정하고 $y = x - p$, $h = \omega[v_1, \dots, v_k]$라 하자($k = 0$이면 $h = \omega$이다). $x_t = p + ty$이다. $h$는 연속미분가능하므로 $x_t$에서 $y$ 방향으로 미분가능하고 그 미분계수는 $dh(x_t)(y)$이다. 편도 (2)에 의해 $t$에서의 값이 $h(x_t)$인 함수 $[0, 1] \to \mathbb{R}$는 미분가능하고
$$
\frac{d}{dt}\,h(x_t) = dh(x_t)(y)
$$
이다. 이 식을 **선분 위의 미분식**이라 부르자. 왼쪽은 이 함수의 $t$에서의 미분계수라는 뜻이다. 오른쪽은 형식 (3)의 (ii)에 의해 $t$의 연속함수이다.

(ii) $k = 0$이면 $\operatorname{K}_p(d\omega)(x) = \int_0^1 dh(x_t)(y)\,dt$이고, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 이 값은 $h(x_1) - h(x_0) = \omega(x) - \omega(p)$이다.

(i) $k \ge 1$이라 하자. *(첫째 항.)* $1 \le i \le k$에 대하여 $g_i = (\operatorname{K}_p\omega)[v_1, \dots, \widehat{v_i}, \dots, v_k]$라 하면, 외미분 (2)의 (i)에서 벡터의 번호를 $1$부터 매겨
$$
\begin{aligned}
&d(\operatorname{K}_p\omega)(x)(v_1, \dots, v_k) \\
&\quad = \sum_{i=1}^{k} (-1)^{i-1}\,dg_i(x)(v_i)
\end{aligned}
$$
이다. $f_{i,j} = \omega[e_j, v_1, \dots, \widehat{v_i}, \dots, v_k]$로 쓰면 전개식에 의해 $g_i(z) = \sum_j (z_j - p_j)\,S_\theta f_{i,j}(z)$이다. 편도 (5)의 곱의 규칙과 (6)의 (ii)에 의해
$$
\begin{aligned}
&dg_i(x)(v_i) \\
&\ = \sum_{j=1}^{n} (v_i)_j\,S_\theta f_{i,j}(x) \\
&\quad + \sum_{j=1}^{n} y_j\,d(S_\theta f_{i,j})(x)(v_i)
\end{aligned}
$$
이다. $(v_i)_j$는 $v_i$의 $j$번째 성분이다. 첫째 합은 $\sum_j (v_i)_je_j = v_i$이므로
$$
\begin{aligned}
\int_0^1 t^{k-1}\,\omega(x_t)(&v_i, v_1, \dots, \\
&\widehat{v_i}, \dots, v_k)\,dt
\end{aligned}
$$
이다. $v_i$를 이웃한 벡터와 $i - 1$번 맞바꾸면 $i$번째 자리로 가므로 [[alternating-form|교대형식]]의 (3)에 의해 이 피적분함수는 $(-1)^{i-1}t^{k-1}h(x_t)$이다. 둘째 합에는 매개 (4)를 쓴다. $dg(x)(v) = \sum_m \partial_mg(x)\,v_m$이므로
$$
\begin{aligned}
&d(S_\theta f_{i,j})(x)(v_i) \\
&\quad = \int_0^1 t^k\,df_{i,j}(x_t)(v_i)\,dt
\end{aligned}
$$
이다. $y$를 고정한 벡터로 보고 $q_i = \omega[y, v_1, \dots, \widehat{v_i}, \dots, v_k]$라 하면 $q_i = \sum_j y_jf_{i,j}$이고, 따라서 둘째 합은 $\int_0^1 t^k\,dq_i(x_t)(v_i)\,dt$이다. 이것들을 넣으면 $(-1)^{i-1}(-1)^{i-1} = 1$이므로
$$
\begin{aligned}
&d(\operatorname{K}_p\omega)(x)(v_1, \dots, v_k) \\
&\ = \int_0^1 k\,t^{k-1}h(x_t)\,dt \\
&\quad + \int_0^1 t^k \sum_{i=1}^{k} (-1)^{i-1}\,dq_i(x_t)(v_i)\,dt
\end{aligned}
$$
이다.

*(둘째 항.)* $d\omega$는 $(k + 1)$-형식이므로 $\operatorname{K}_p(d\omega)$의 가중치는 $t^k$이다. 외미분 (2)의 (i)을 점 $x_t$와 벡터 $y, v_1, \dots, v_k$에 쓰면
$$
\begin{aligned}
&\operatorname{K}_p(d\omega)(x)(v_1, \dots, v_k) \\
&\ = \int_0^1 t^k\,d\omega(x_t)(y, v_1, \dots, v_k)\,dt \\
&\ = \int_0^1 t^k\,dh(x_t)(y)\,dt \\
&\quad + \int_0^1 t^k \sum_{i=1}^{k} (-1)^{i}\,dq_i(x_t)(v_i)\,dt
\end{aligned}
$$
이다.

*(합.)* 두 식을 더하면 $q_i$가 든 항이 지워지고
$$
\begin{aligned}
\int_0^1 \bigl(&k\,t^{k-1}h(x_t) \\
&+ t^k\,dh(x_t)(y)\bigr)\,dt
\end{aligned}
$$
가 남는다. [[derivative-of-power|거듭제곱 함수의 미분]]과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4), 그리고 선분 위의 미분식에 의해 피적분함수는 $\psi(t) = t^kh(x_t)$의 도함수이다. 이 도함수는 연속이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 적분은 $\psi(1) - \psi(0)$이다. $k \ge 1$이므로 $\psi(0) = 0$이고, $\psi(1) = h(x) = \omega(x)(v_1, \dots, v_k)$이다. $x$와 $v_1, \dots, v_k$가 아무것이었으므로 등식이 성립한다.

**(3)** $d\omega = 0$이면 $\operatorname{K}_p(d\omega) = 0$이므로 (2)의 (i)에 의해 $\omega = d(\operatorname{K}_p\omega)$이다. (1)의 (ii)에 의해 $\operatorname{K}_p\omega$는 연속미분가능하므로 $\omega$는 완전 형식이다. 별 모양 열린집합에는 기준점 $p$가 있으므로 둘째 문장이 나온다. 셋째 문장은 [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (3)이다.

**(4)** ${\operatorname{wk}_{F(x_t)}}(x - p) = \langle F(x_t), x - p \rangle$이므로 첫 식은 정의이고, 오른쪽은 [[poincare-lemma|푸앵카레 보조정리]]의 (1)의 $g(x)$이다. [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (5)에 의해 ${\operatorname{wk}_F}$가 닫힌 형식인 것은 $F$가 회전이 없는 것과, 완전 형식인 것은 $F$가 퍼텐셜을 갖는 것과 같은 말이고, 연속미분가능한 $1$-형식은 모두 연속미분가능한 $F$의 ${\operatorname{wk}_F}$이다([[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (1)의 (i), (ii)).

**(5)** $\nu = dx_1 \wedge \cdots \wedge dx_n$이라 하자. 유량 형식의 정의에 의해 $(x - p) \lrcorner (f(x_t)\,\nu) = f(x_t)\,{\operatorname{fl}_{x-p}}$이다. 여기에 $t^{n-1}$을 곱해 적분하면 $t$에 따르는 것은 $t^{n-1}f(x_t)$뿐이므로 $(\operatorname{K}_p\omega)(x) = \bigl(\int_0^1 t^{n-1}f(x_t)\,dt\bigr){\operatorname{fl}_{x-p}} = {\operatorname{fl}_{G(x)}}$이다(끼움 (1)). $f$가 연속미분가능하면 [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (7)에 의해 $\omega$는 닫힌 형식이므로 (3)에 의해 $\omega = d({\operatorname{fl}_G})$이다. $\operatorname{K}_p\omega$가 연속미분가능하므로 $G$도 그렇고, [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (3)과 형식 (1)의 (iii)에 의해 $\operatorname{div} G = f$이다. 형식 (1)의 (iii)에 의해 모든 $n$-형식이 $f\,\nu$ 꼴이고, 형식이 연속미분가능하면 $f$가 연속미분가능하다.

**(6)** [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (4)의 (ii)에 의해 $\omega|_{B(x, r)}$는 닫힌 형식이고, [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (1)에 의해 $B(x, r)$는 별 모양 열린집합이다. (3)을 쓴다.
:::

## 예시와 반례

:::example[평면의 넓이 형식]
$\mathbb{R}^2$에서 $\omega = dx_1 \wedge dx_2$이고 기준점이 $p$이면 (5)에서 $\int_0^1 t\,dt = \frac{1}{2}$이므로 $G(x) = \frac{1}{2}(x - p)$이고
$$
\begin{aligned}
\operatorname{K}_p\omega = \tfrac{1}{2}\bigl(&(x_1 - p_1)\,dx_2 \\
&- (x_2 - p_2)\,dx_1\bigr)
\end{aligned}
$$
입니다. 외미분하면 $\frac{1}{2}(dx_1 \wedge dx_2 - dx_2 \wedge dx_1) = dx_1 \wedge dx_2$입니다. 기준점 $p$와 $p'$에서 얻은 두 형식의 차는 계수가 상수인 $1$-형식이고, (3)이 말하듯 닫힌 형식입니다.
:::

:::example[계수가 상수가 아닌 2-형식]
$\mathbb{R}^3$에서 $p = 0$이고 $\omega = x_1\,dx_1 \wedge dx_3$이라 합시다. $d\omega = 0$입니다. $x_t = tx$이므로
$$
\begin{aligned}
&\omega(tx)(x, v) \\
&\quad = t\,x_1(x_1v_3 - x_3v_1)
\end{aligned}
$$
이고, 가중치 $t^{k-1} = t$를 곱해 적분하면 $\int_0^1 t^2\,dt = \frac{1}{3}$이 나와
$$
\begin{aligned}
&\operatorname{K}_0\omega \\
&\quad = \tfrac{1}{3}\bigl(x_1^2\,dx_3 - x_1x_3\,dx_1\bigr)
\end{aligned}
$$
입니다. 외미분은 $\frac{1}{3}(2x_1\,dx_1 \wedge dx_3 - x_1\,dx_3 \wedge dx_1) = x_1\,dx_1 \wedge dx_3$입니다. $\omega = d\bigl(\frac{1}{2}x_1^2\,dx_3\bigr)$이기도 하므로, $\operatorname{K}_0\omega$는 답 가운데 하나일 뿐입니다.
:::

:::counterexample[가중치를 빠뜨린 경우]
$\operatorname{K}_p$의 정의에서 $t^{k-1}$을 빼면 등식 (2)가 성립하지 않습니다. $\mathbb{R}^2$의 $\omega = dx_1 \wedge dx_2$와 $p = 0$에서 가중치 없이 적분하면 $x_1\,dx_2 - x_2\,dx_1$이 되고, 그 외미분은 $\omega$가 아니라 $2\,\omega$입니다. $k = 1$이면 $t^0 = 1$이라 이 차이가 드러나지 않습니다.
:::

:::counterexample[원점을 뺀 직선 위의 0-형식]
$\{x \in \mathbb{R}^1 : x_1 \ne 0\}$은 어느 점에 대해서도 별 모양이 아닙니다. 그 위에서 $x_1 > 0$이면 $1$, $x_1 < 0$이면 $0$인 함수 $f$는 $df = 0$이지만 상수가 아닙니다. 별 모양 열린집합에서는 (2)의 (ii)에 의해 $df = 0$이면 $f(x) = f(p)$여서 이런 일이 생기지 않습니다.
:::

## 확인 질문

:::check[닫힌 형식이 아닐 때의 등식]
$\mathbb{R}^2$에서 $p = 0$이고 $\omega = x_2\,dx_1$이라 합시다. $\operatorname{K}_0\omega$와 $\operatorname{K}_0(d\omega)$를 구하고 (2)의 (i)을 확인하세요.

**답.** $\operatorname{K}_0\omega = \int_0^1 tx_2x_1\,dt = \frac{1}{2}x_1x_2$입니다. $d\omega = -dx_1 \wedge dx_2$이므로 $\operatorname{K}_0(d\omega) = -\frac{1}{2}(x_1\,dx_2 - x_2\,dx_1)$입니다. 더하면
$$
\begin{aligned}
&\tfrac{1}{2}(x_2\,dx_1 + x_1\,dx_2) \\
&\quad - \tfrac{1}{2}(x_1\,dx_2 - x_2\,dx_1) \\
&\quad = x_2\,dx_1 = \omega
\end{aligned}
$$
입니다. $\operatorname{K}_0\omega$의 외미분만으로는 $\omega$가 되지 않습니다.
:::

:::check[직선 위에서 (5)]
$n = 1$이고 $U = \mathbb{R}^1$, $p = 0$일 때 (5)의 $G$는 무엇입니까? $f(x) = 3x_1^2$에서 계산해 보세요.

**답.** $G_1(x) = x_1\int_0^1 f(tx)\,dt$입니다. $f(x) = 3x_1^2$이면 $G_1(x) = x_1 \cdot 3x_1^2 \cdot \frac{1}{3} = x_1^3$이고 $\partial_1G_1 = 3x_1^2 = f$입니다. $n = 1$이면 $n$-형식이 $1$-형식이므로 (4)와 (5)는 같은 식이고, $G_1$은 $0$에서 값이 $0$인 원시함수에 해당합니다.
:::
