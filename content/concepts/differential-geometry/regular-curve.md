---
title: 정칙 곡선과 단위 접벡터
title_en: Regular Curves and the Unit Tangent Vector
aliases: [정칙 곡선, 단위 접벡터, 속력, regular curve, unit tangent vector, speed]
kind: definition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "연속미분가능한 곡선 γ 의 도함수가 어디서도 0 이 아니면 γ 를 정칙 곡선이라 하고, 단위 접벡터 𝐭_γ = γ′/‖γ′‖ 를 정한다. γ 가 k번 연속미분가능한 정칙 곡선이면 속력 ‖γ′‖ 과 𝐭_γ 는 k − 1번 연속미분가능하고, 2번 연속미분가능하면 𝐭_γ′ = γ″/‖γ′‖ − ⟨γ′, γ″⟩γ′/‖γ′‖³ 이며 𝐭_γ′ 은 𝐭_γ 에 수직이다. 값이 단위벡터인 곡선의 도함수가 그 곡선에 수직이라는 것과, 선분·원·그래프 곡선이 정칙이라는 것을 함께 진술한다."
requires: [interval, real-valued-function, real-function-space, standard-inner-product, norm-in-inner-product-space, derivative-rules, continuously-differentiable, cosine-and-sine, derivatives-of-cosine-and-sine, curves-and-mean-value-inequality, curve-on-a-closed-interval, arc-length-function, circle-curve, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "1 Definitions, D Smooth curves, p.13, curves.tex:150–162; Exercise 1.7, p.13, curves.tex:220–222; Exercise 1.8, p.14, curves.tex:267–272; 3 Curvature, A Acceleration of a unit-speed curve, Proposition 3.1, p.28, curve-curvature-new.tex:15–30; B Curvature, Exercise 3.4, p.29, curve-curvature-new.tex:51–53; C Tangent indicatrix, p.29–30, curve-curvature-new.tex:55–84; Semisolutions, 1.7, 1.8, p.185, sol-new.tex:68–70, 79–81; 3.4, 3.5, 3.13, p.188, sol-new.tex:408, 410–416, 442–446"
    checked: original
    note: "출처는 속도 벡터 γ′(t) 가 어느 점에서도 0 이 되지 않는 매개화를 regular 라 하고, 매개화가 smooth 이고 regular 인 parametrized curve 를 smooth 라 하며, regular smooth 매개화를 갖는 단순 공간 곡선을 smooth 라 하고 'Pedantically, one could call them regular smooth curves' 라 적는다(p.13). 이 항목의 '정칙 곡선'은 연속미분가능한 곡선(무한 번 미분가능을 요구하지 않는다)에 같은 조건을 둔 것이고, 차수는 'k번 연속미분가능한 정칙 곡선'처럼 따로 적는다. 출처 3장 C Tangent indicatrix(p.29)는 smooth space curve(출처의 smooth 는 regular 를 포함한다)의 tangent indicatrix 를 tan(t) = γ′(t)/|γ′(t)| 로 정하고 그 값이 단위 구면에 있다고 적는다. 이 항목의 단위 접벡터 𝐭_γ 는 같은 식이다. (2)의 (ii)의 둘째 식 𝐭_γ′ = (γ″ − ⟨𝐭_γ, γ″⟩𝐭_γ)/‖γ′‖ 는 출처 Exercise 3.5(곡률의 식)의 풀이 힌트(Semisolutions 3.5, p.188)가 '증명해 쓰라'고 하는 등식 γ″ − (γ″)^⊥ = 𝐭·⟨γ″, 𝐭⟩ 와 같은 분해를 쓴다. (3)은 출처 Proposition 3.1(p.28, 단위 속력 곡선에서 γ′ ⊥ γ″)의 증명, 곧 ⟨γ′, γ′⟩ = 1 을 미분하는 논법과 같고, 출처는 3.13 의 풀이 힌트(p.188)에서 같은 논법으로 tan′ ⊥ tan 을 적는다. Exercise 3.4(p.29, 구면 위의 곡선의 곡률은 1 이상)의 풀이 힌트(p.188)도 ⟨γ(s), γ(s)⟩ = 1 을 미분하라고 하며, (3)과 확인 질문 '(3)에서 $\\lVert u(t) \\rVert = 1$ 대신 $\\lVert u(t) \\rVert$가 상수 $c$이면?'은 같은 발상이다. 반례 '도함수가 $0$이 되는 곡선'의 곡선 (t², t³) 의 상은 Exercise 1.8(p.14)이 단순 곡선인지, 매끄러운 곡선인지 묻는 집합 y² = x³ 이고, 해답 쪽(p.185)은 이것을 semicubical parabola 라 부르며 L 자 모양 연습문제(Exercise 1.5)처럼 따져 보라고 적는다. 반례 '같은 상, 정칙이 아닌 매개화'는 Exercise 1.7(p.13), 곧 삼차 포물선 y = x³ 의 매끄럽지만 정칙이 아닌 매개화를 찾으라는 연습문제와 같은 발상이고, 해답 쪽(p.185)은 (t, t³) 을 한 점에서 속력이 0 이 되도록 고치라고 적는다."
  - ref: lebl-basic-analysis-2
    loc: "9.2절 Path integrals, 9.2.1소절 Piecewise smooth paths, Definition 9.2.1 (p.71), Example 9.2.3 (p.72), Example 9.2.4 (p.73)"
    checked: original
    note: "출처 Definition 9.2.1 은 γ : [a, b] → ℝⁿ 이 연속미분가능하고 모든 t 에서 γ′(t) ≠ 0 일 때 smooth path 라 한다. (1)의 (iv)는 [a, b] 위의 1번 연속미분가능한 정칙 곡선이 바로 이 조건이라는 것이다. Example 9.2.4(p.73)는 연속미분가능한 f 의 그래프 (t, f(t)) 가 도함수 (1, f′(t)) 이 0 이 아니어서 smooth path 라고 적으며, (4)의 (iii)과 같은 것이다. Example 9.2.3(p.72)은 γ′(0) = (0, 0) 이어서 상이 원점에서 꺾이는 연속미분가능한 경로 (t < 0 에서 (t², 0), t ≥ 0 에서 (0, t²)) 를 들며, 반례 '도함수가 $0$이 되는 곡선'과 같은 발상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(단순 주기 곡선의 동치 꼴, 출처의 simple curve 정의 대조)"
updated: 2026-12-16
---

:::statement
구간은 [[interval]]의 것이고, $n$은 자연수이며, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선, 도함수 $\gamma'$, 곡선의 연속미분가능은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선과 $j$계 도함수 $\gamma^{(j)}$, $\gamma''$, 실함수 $\lVert \gamma' \rVert$와 곡선 $u\gamma$는 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이다. 실함수의 $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이다. 아래에서 $I$는 구간이다.

**정칙 곡선.** 연속미분가능한 곡선 $\gamma : I \to \mathbb{R}^n$이 모든 $t \in I$에서 $\gamma'(t) \ne 0_{\mathbb{R}^n}$을 만족할 때 $\gamma$를 $I$ 위의 **정칙 곡선**(regular curve)이라 한다. $k$가 자연수이고 $\gamma$가 $k$번 연속미분가능한 정칙 곡선이면 "$k$번 연속미분가능한 정칙 곡선"이라 한다. 정칙 곡선 $\gamma$에서 $t$에서의 값이 $\lVert \gamma'(t) \rVert$인 실함수 $\lVert \gamma' \rVert : I \to \mathbb{R}$를 $\gamma$의 **속력**(speed)이라 하고, 곡선
$$
\mathbf{t}_\gamma(t) = \frac{\gamma'(t)}{\lVert \gamma'(t) \rVert} = \lVert \gamma'(t) \rVert^{-1}\gamma'(t)
$$
로 정한 $\mathbf{t}_\gamma : I \to \mathbb{R}^n$을 $\gamma$의 **단위 접벡터**(unit tangent vector)라 한다. 기호 $\mathbf{t}_\gamma$의 아래첨자는 빼지 않는다. "정칙"은 이 강의에서 "정칙 곡선"이라는 한 이름으로만 쓴다.

다음이 성립한다. 아래에서 $k$는 자연수이고 $\gamma : I \to \mathbb{R}^n$은 $k$번 연속미분가능한 정칙 곡선이다.

1. (기본)
   - (i) 모든 $t \in I$에서 $0 < \lVert \gamma'(t) \rVert$, $\lVert \mathbf{t}_\gamma(t) \rVert = 1$이고 $\gamma'(t) = \lVert \gamma'(t) \rVert\,\mathbf{t}_\gamma(t)$이다.
   - (ii) $1 \le r \le k$이면 $\gamma$는 $r$번 연속미분가능한 정칙 곡선이다. $J$가 구간이고 $J \subseteq I$이면 $\gamma|_J$는 $k$번 연속미분가능한 정칙 곡선이고 $\mathbf{t}_{\gamma|_J} = \mathbf{t}_\gamma|_J$이다.
   - (iii) 모든 $t \in I$에서 $\lVert \gamma'(t) \rVert = 1$이면 $\mathbf{t}_\gamma = \gamma'$이다.
   - (iv) $a < b$이고 $I = [a, b]$이면 $\gamma$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 뜻으로 연속미분가능한 곡선이고 모든 $t$에서 $\gamma'(t) \ne 0_{\mathbb{R}^n}$이다. 따라서 [[arc-length-function|호의 길이 함수]]의 (3)을 $\gamma$에 쓸 수 있다.
2. (속력과 단위 접벡터의 차수)
   - (i) 속력 $\lVert \gamma' \rVert$와 $t$에서의 값이 $\lVert \gamma'(t) \rVert^{-1}$인 실함수 $I \to \mathbb{R}$는 $k - 1$번 연속미분가능하다. 단위 접벡터 $\mathbf{t}_\gamma$는 $k - 1$번 연속미분가능한 곡선이다.
   - (ii) $2 \le k$이면 모든 $t \in I$에서
     $$
     \begin{aligned}
     &\mathbf{t}_\gamma'(t) = \frac{\gamma''(t)}{\lVert \gamma'(t) \rVert} \\
     &\quad - \frac{\langle \gamma'(t), \gamma''(t) \rangle}{\lVert \gamma'(t) \rVert^3}\,\gamma'(t) \\
     &= \frac{1}{\lVert \gamma'(t) \rVert}\bigl(\gamma''(t) \\
     &\quad - \langle \mathbf{t}_\gamma(t), \gamma''(t) \rangle\,\mathbf{t}_\gamma(t)\bigr)
     \end{aligned}
     $$
     이고 $\langle \mathbf{t}_\gamma(t), \mathbf{t}_\gamma'(t) \rangle = 0$이다. 또 속력의 도함수는 $\lVert \gamma' \rVert'(t) = \langle \mathbf{t}_\gamma(t), \gamma''(t) \rangle$이다.
3. (값이 단위벡터인 곡선) $u : I \to \mathbb{R}^n$이 미분가능한 곡선이고 모든 $t \in I$에서 $\lVert u(t) \rVert = 1$이면, 모든 $t \in I$에서 $\langle u(t), u'(t) \rangle = 0$이다. (2)의 (ii)의 수직 조건은 $u = \mathbf{t}_\gamma$인 경우이다.
4. (기본 예)
   - (i) $p$, $v \in \mathbb{R}^n$이고 $v \ne 0_{\mathbb{R}^n}$이면 $t$에서의 값이 $p + tv$인 곡선 $I \to \mathbb{R}^n$은 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 단위 접벡터의 값은 늘 $\lVert v \rVert^{-1}v$이다. 특히 $p \ne q$이면 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (3)의 선분 곡선 $\sigma_{p,q}$는 그렇다.
   - (ii) $p \in \mathbb{R}^2$이고 $r$가 양수이면 [[circle-curve|원 곡선]]의 $\tilde{c}_{p,r} : \mathbb{R} \to \mathbb{R}^2$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고, 모든 실수 $t$에서 속력은 $r$, $\mathbf{t}_{\tilde{c}_{p,r}}(t) = (-\sin t, \cos t)$이다.
   - (iii) $u : I \to \mathbb{R}$가 $k$번 연속미분가능하면 $x$에서의 값이 $(x, u(x))$인 곡선 $\beta : I \to \mathbb{R}^2$는 $k$번 연속미분가능한 정칙 곡선이고 $\beta'(x) = (1, u'(x))$이다.
:::

:::english
$I$ is an interval and $\mathbb{R}^n$ carries the standard inner product and norm. Curves, derivatives and $k$ times continuously differentiable curves are as in the earlier entries.

**Regular curves.** A continuously differentiable curve $\gamma : I \to \mathbb{R}^n$ with $\gamma'(t) \ne 0$ for all $t$ is a **regular curve**; if moreover it is $k$ times continuously differentiable, it is a $k$ times continuously differentiable regular curve. Its **speed** is the real function $\lVert \gamma' \rVert$, and its **unit tangent vector** is $\mathbf{t}_\gamma(t) = \gamma'(t)/\lVert \gamma'(t) \rVert$. "Regular" is used in this course only within the name "regular curve".

Let $\gamma$ be a $k$ times continuously differentiable regular curve ($k \ge 1$).

1. (Basics) $\lVert \mathbf{t}_\gamma \rVert = 1$ and $\gamma' = \lVert \gamma' \rVert \mathbf{t}_\gamma$; lower orders and restrictions remain regular; if the speed is $1$, then $\mathbf{t}_\gamma = \gamma'$; on $[a, b]$ the arc length reparametrization of vector calculus applies.
2. (Orders) The speed, its reciprocal and $\mathbf{t}_\gamma$ are $k - 1$ times continuously differentiable. If $k \ge 2$, then $\mathbf{t}_\gamma' = \gamma''/\lVert \gamma' \rVert - \langle \gamma', \gamma'' \rangle \gamma'/\lVert \gamma' \rVert^3$, $\langle \mathbf{t}_\gamma, \mathbf{t}_\gamma' \rangle = 0$, and $\lVert \gamma' \rVert' = \langle \mathbf{t}_\gamma, \gamma'' \rangle$.
3. (Unit-vector valued curves) If $u$ is differentiable with $\lVert u \rVert = 1$, then $\langle u, u' \rangle = 0$.
4. (Basic examples) Lines $p + tv$ with $v \ne 0$, the circle curve $\tilde{c}_{p,r}$ (speed $r$, $\mathbf{t}(t) = (-\sin t, \cos t)$), and graph curves $(x, u(x))$ are regular, with the stated orders.
:::

## 직관

곡선 $\gamma$를 시각 $t$에 점이 있는 위치로 보면 $\gamma'(t)$는 속도이고 $\lVert \gamma'(t) \rVert$는 속력입니다. 정칙 곡선은 점이 한 번도 멈추지 않는 운동입니다. 멈추지 않으므로 어느 순간에도 "어느 방향으로 가고 있는가"가 정해지고, 그 방향이 단위 접벡터 $\mathbf{t}_\gamma(t)$입니다. 점이 멈추는 순간에는 방향이 정해지지 않고, 상에 뾰족한 점이 생길 수 있습니다(예: $(t^2, t^3)$은 $t = 0$에서 멈추고 상은 뾰족합니다).

길이가 늘 $1$인 벡터가 움직이면 그 변화는 길이를 바꾸지 않는 쪽, 곧 자기 자신에 수직인 쪽으로만 일어납니다. 그래서 $\mathbf{t}_\gamma'$은 $\mathbf{t}_\gamma$에 수직이고, $\mathbf{t}_\gamma'$의 크기가 "방향이 얼마나 빨리 바뀌는가", 곧 다음 단원의 곡률이 됩니다. 단위 접벡터는 속도를 속력으로 나눈 것이어서 차수가 하나 떨어집니다. $\gamma$가 $k$번 연속미분가능하면 $\gamma'$은 $k - 1$번이고, 나눗셈과 제곱근은 차수를 더 떨어뜨리지 않습니다.

## 증명

:::idea
속력은 $\sqrt{\langle \gamma', \gamma' \rangle}$이고 그 역수는 $\langle \gamma', \gamma' \rangle^{-1/2}$이다. $\gamma'$이 $k - 1$번 연속미분가능하므로 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)와 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (6)으로 차수가 정해지고, 미분계수는 같은 (6)의 식과 곱의 규칙으로 계산한다.
:::

:::hint
$w(t) = \langle \gamma'(t), \gamma'(t) \rangle^{-1/2}$로 두면 $\mathbf{t}_\gamma = w\gamma'$이고 $w'(t) = -\langle \gamma'(t), \gamma''(t) \rangle\,\langle \gamma'(t), \gamma'(t) \rangle^{-3/2}$이다.
:::

:::proof
"곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 번호이고, "규칙 (n)"은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 번호이다.

**(1).** (i) 각 $t$에서 $\gamma'(t) \ne 0_{\mathbb{R}^n}$이므로 [[norm-in-inner-product-space|노름]]의 (1)에 의해 $0 < \lVert \gamma'(t) \rVert$이고, 같은 항목의 (4)에 의해 $\lVert \gamma'(t) \rVert^{-1}\gamma'(t)$는 단위벡터이며 $\gamma'(t) = \lVert \gamma'(t) \rVert\,(\lVert \gamma'(t) \rVert^{-1}\gamma'(t))$이다.

(ii) 곡선 (1)의 (iii)에 의해 $\gamma$는 $r$번 연속미분가능하고 도함수는 같으므로 정칙이다. 곡선 (1)의 (iv)에 의해 $\gamma|_J$는 $k$번 연속미분가능하고 $(\gamma|_J)' = \gamma'|_J$이므로 정칙이며 단위 접벡터는 $\mathbf{t}_\gamma$의 제한이다.

(iii) $\lVert \gamma'(t) \rVert^{-1} = 1$이다.

(iv) 곡선 (1)의 (iii), (v)에 의해 $\gamma$는 $[a, b]$ 위의 연속미분가능한 곡선이고, 정칙 곡선의 정의에 의해 $\gamma'$은 $0_{\mathbb{R}^n}$이 되지 않는다. 이것이 [[arc-length-function|호의 길이 함수]]의 (3)의 가정이다.

**(2).** (i) 곡선 (1)의 (ii)에 의해 $\gamma'$은 $k - 1$번 연속미분가능한 곡선이고 그 값은 $0_{\mathbb{R}^n}$이 아니다. 곡선 (2)의 (iii)에 의해 $\lVert \gamma' \rVert$는 $k - 1$번 연속미분가능하고 값이 모두 양수이다. 규칙 (4)에 의해 $t$에서의 값이 $\lVert \gamma'(t) \rVert^{-1}$인 실함수 $1/\lVert \gamma' \rVert$도 $k - 1$번 연속미분가능하고, 곡선 (2)의 (i)의 실함수배에 의해 $\mathbf{t}_\gamma = (1/\lVert \gamma' \rVert)\gamma'$은 $k - 1$번 연속미분가능하다.

(ii) $2 \le k$라 하고 $v = \lVert \gamma' \rVert$로 쓰자(이 증명 안에서만 쓰는 글자이다). (i)에 의해 $v$와 $1/v$는 $1$번 이상 연속미분가능하므로 미분가능하다. 곡선 (2)의 (iii)을 $\gamma'$에 쓰면($\gamma'$은 $1$번 이상 연속미분가능하고 곡선 (1)의 (ii)에 의해 $(\gamma')' = \gamma''$이다) $v'(t) = \langle \gamma'(t), \gamma''(t) \rangle / v(t) = \langle \mathbf{t}_\gamma(t), \gamma''(t) \rangle$이다. [[derivative-rules|미분법의 기본 규칙]]의 (6)의 역수의 식에 의해 $(1/v)'(t) = -v'(t)\,v(t)^{-2} = -\langle \gamma'(t), \gamma''(t) \rangle\,v(t)^{-3}$이다. 곡선 (2)의 (iv)의 곱의 규칙 $(u\gamma')' = u'\gamma' + u\gamma''$을 $u = 1/v$에 쓰면
$$
\begin{aligned}
\mathbf{t}_\gamma'(t) &= -\frac{\langle \gamma'(t), \gamma''(t) \rangle}{v(t)^3}\,\gamma'(t) \\
&\quad + \frac{\gamma''(t)}{v(t)}
\end{aligned}
$$
이다. $\gamma'(t) = v(t)\mathbf{t}_\gamma(t)$를 넣으면 $\langle \gamma'(t), \gamma''(t) \rangle\,\gamma'(t)/v(t)^3 = \langle \mathbf{t}_\gamma(t), \gamma''(t) \rangle\,\mathbf{t}_\gamma(t)/v(t)$이므로 둘째 식이 된다. 수직 조건은 둘째 식과 $\langle \mathbf{t}_\gamma(t), \mathbf{t}_\gamma(t) \rangle = 1$에서
$$
\begin{aligned}
&\langle \mathbf{t}_\gamma(t), \mathbf{t}_\gamma'(t) \rangle \\
&= \frac{\langle \mathbf{t}_\gamma(t), \gamma''(t) \rangle - \langle \mathbf{t}_\gamma(t), \gamma''(t) \rangle}{v(t)} \\
&= 0
\end{aligned}
$$
이다. (3)으로도 얻는다.

**(3).** 모든 $t$에서 $\langle u(t), u(t) \rangle = \lVert u(t) \rVert^2 = 1$이므로([[norm-in-inner-product-space|노름]]의 (2)) 실함수 $\langle u, u \rangle$는 값이 $1$인 상수함수이다. [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 그 도함수는 값이 $0$인 상수함수이다. 한편 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 $\langle u, u \rangle'(t) = \langle u'(t), u(t) \rangle + \langle u(t), u'(t) \rangle = 2\langle u(t), u'(t) \rangle$이다. 따라서 $\langle u(t), u'(t) \rangle = 0$이다.

**(4).** (i) 곡선 (2)의 (i)에 의해 이 곡선은 모든 $k$에서 $k$번 연속미분가능하고, 같은 항목의 (2)의 (iv)와 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 도함수의 값은 늘 $v \ne 0_{\mathbb{R}^n}$이다. 단위 접벡터는 정의에서 $\lVert v \rVert^{-1}v$이다. $\sigma_{p,q}(t) = p + t(q - p)$이고 $q - p \ne 0_{\mathbb{R}^n}$이다.

(ii) $\tilde{c}_{p,r}$의 성분 함수는 $p_1 + r\cos t$, $p_2 + r\sin t$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)에 의해 $\cos$와 $\sin$은 무한 번 미분가능하므로 규칙 (1)의 (iv)와 (2)에 의해 두 성분 함수는 모든 $k$에서 $k$번 연속미분가능하다. [[circle-curve|원 곡선]]의 (1)의 (i)에 의해 $\tilde{c}_{p,r}'(t) = (-r\sin t, r\cos t)$이고 $\lVert \tilde{c}_{p,r}'(t) \rVert = r > 0$이므로 정칙 곡선이고, $\mathbf{t}_{\tilde{c}_{p,r}}(t) = r^{-1}(-r\sin t, r\cos t) = (-\sin t, \cos t)$이다.

(iii) $\beta$의 성분 함수는 $x$에서의 값이 $x$인 함수와 $u$이고, 앞의 것은 규칙 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하다. 따라서 $\beta$는 $k$번 연속미분가능하고 $\beta'(x) = (1, u'(x))$이며, 첫 성분이 $1$이므로 $\beta'(x) \ne 0_{\mathbb{R}^2}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[포물선의 단위 접벡터]
$u(x) = x^2$의 그래프 곡선 $\beta(x) = (x, x^2)$ ($x \in \mathbb{R}$)는 (4)의 (iii)에 의해 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 $\beta'(x) = (1, 2x)$, 속력은 $\sqrt{1 + 4x^2}$이며
$$
\mathbf{t}_\beta(x) = \frac{(1,\ 2x)}{\sqrt{1 + 4x^2}}
$$
이다. $\beta''(x) = (0, 2)$이므로 (2)의 (ii)의 첫째 식은
$$
\begin{aligned}
\mathbf{t}_\beta'(x) &= \frac{(0,\ 2)}{\sqrt{1 + 4x^2}} - \frac{4x\,(1,\ 2x)}{(1 + 4x^2)^{3/2}} \\
&= \frac{(-4x,\ 2)}{(1 + 4x^2)^{3/2}}
\end{aligned}
$$
이고, 실제로 $\langle (1, 2x), (-4x, 2) \rangle = -4x + 4x = 0$이다.
:::

:::counterexample[도함수가 $0$이 되는 곡선]
$\gamma(t) = (t^2, t^3)$으로 정한 $\gamma : \mathbb{R} \to \mathbb{R}^2$는 모든 $k$에서 $k$번 연속미분가능하지만 $\gamma'(0) = (0, 0)$이므로 정칙 곡선이 아니다. $t > 0$에서 $\mathbf{t}_\gamma(t) = (2, 3t)/\sqrt{4 + 9t^2}$은 $t$가 $0$으로 갈 때 $(1, 0)$에 가깝고, $t < 0$에서는 $\gamma'(t) = (2t, 3t^2) = t\,(2, 3t)$이며 $t < 0$이므로 $\mathbf{t}_\gamma(t) = -(2, 3t)/\sqrt{4 + 9t^2}$은 $(-1, 0)$에 가깝다. 멈춘 점의 양쪽에서 방향이 반대가 되어, 단위 접벡터를 $\mathbb{R}$ 전체에서 연속으로 정할 수 없다.
:::

:::counterexample[같은 상, 정칙이 아닌 매개화]
$\gamma(t) = (t^3, t^3)$으로 정한 $\gamma : \mathbb{R} \to \mathbb{R}^2$의 상은 직선 $\{(x, x) : x \in \mathbb{R}\}$이고, 이 직선은 $t$에서의 값이 $(t, t)$인 정칙 곡선의 상이기도 하다. 그러나 $\gamma'(0) = (0, 0)$이므로 $\gamma$는 정칙 곡선이 아니다. 정칙은 상이 아니라 매개화(함수 $\gamma$)의 성질이다.
:::

## 확인 질문

:::check[$\gamma$가 $1$번 연속미분가능한 정칙 곡선이면 $\mathbf{t}_\gamma$는 어떤 곡선인가?]
(2)의 (i)을 $k = 1$로 쓰면 $\mathbf{t}_\gamma$는 $0$번 연속미분가능, 곧 연속인 곡선이다. 미분가능하다는 보장은 없다.
:::

:::check[(3)에서 $\lVert u(t) \rVert = 1$ 대신 $\lVert u(t) \rVert$가 상수 $c$이면?]
같은 계산에서 $\langle u, u \rangle$가 값이 $c^2$인 상수함수이므로 역시 모든 $t$에서 $\langle u(t), u'(t) \rangle = 0$이다.
:::
