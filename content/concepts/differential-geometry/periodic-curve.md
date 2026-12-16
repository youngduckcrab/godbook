---
title: 주기 곡선
title_en: Periodic Curves
aliases: [L-주기 곡선, 단순 L-주기 곡선, 단순 주기 곡선, 한 주기의 길이, 주기 곡선의 호의 길이 매개화, periodic curve, simple periodic curve]
kind: definition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "양수 L 에 대하여 모든 t 에서 γ(t + L) = γ(t) 인 곡선 γ : ℝ → ℝⁿ 을 L-주기 곡선이라 하고, 한 주기 [0, L) 에서 같은 점을 두 번 지나지 않으면 단순 L-주기 곡선이라 한다. 성분이 L-주기 함수라는 것, 도함수·속력·단위 접벡터의 주기성, 한 주기로 제한한 것이 벡터 미적분의 닫힌 곡선이고 그 길이가 시작점에 무관하다는 것, 정칙 주기 곡선의 ℝ 위의 호의 길이 매개화, 주기를 지키는 다시 매기기, 단순성의 동치 꼴(γ(s) = γ(t) 인 것은 정확히 s − t ∈ Lℤ 일 때), 원 곡선이 단순 2π-주기 정칙 곡선이라는 것을 진술한다."
requires: [interval, real-valued-function, real-function-space, standard-inner-product, norm-in-inner-product-space, continuity-of-maps-into-rn, continuity-agrees-with-analysis, oriented-integral, fundamental-theorem-of-calculus-second-form, cosine-and-sine, definition-of-pi, unit-circle-parametrization, periodic-function, integral-of-periodic-function, curves-and-mean-value-inequality, curve-on-a-closed-interval, length-of-a-curve, arc-length-function, circle-curve, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "1 Definitions, B Simple curves, p.11, curves.tex:44–60; C Parametrized curves, p.11–12, curves.tex:83–140; D Smooth curves, p.13, curves.tex:150–164"
    checked: original
    note: "출처는 정의역이 원이나 구간인 연속 사상을 parametrized curve 라 하고, 정의역이 원이면 closed curve, 닫힌구간 [a, b] 위의 arc 가 γ(a) = γ(b) 이면 loop 라 한다(curves.tex:83–106). 이어서 모든 loop 와 simple closed curve 는 고정된 주기 ℓ > 0 에 대하여 γ(t + ℓ) = γ(t) 인 periodic parametrized curve γ : ℝ → X 로 나타낼 수 있다고 하고, 단위원을 2π-주기 매개화 γ(t) = (cos t, sin t) 로 예를 들며, 거꾸로 주기 매개화를 가진 곡선은 loop 를 준다고 적는다(curves.tex:136–140, p.12). D 절(p.13)은 닫힌 곡선의 매개화는 주기적이라고 가정한다고 하고, 매끄러운 loop 가 기술하는 닫힌 곡선이 밑점에서 매끄럽지 않을 수 있다고 그림과 함께 적는다(curves.tex:163–164). 반례 '두 끝의 도함수가 다른 닫힌 곡선'은 이것과 같은 발상이다. 이 항목은 'L-주기 곡선'을 출처의 periodic parametrized curve 와 같은 조건(주기 L)으로 정하고, '닫힌 곡선'이라는 말은 벡터 미적분의 뜻(닫힌구간 위에서 시작점과 끝점이 같다)으로만 쓴다. (3)의 '한 주기로 제한하면 닫힌 곡선'은 출처의 '주기 매개화를 가진 곡선은 loop 를 준다'에 해당한다. 출처는 실수 구간과 국소적으로 위상동형인 연결 부분집합을 simple curve 라 하고, 그런 곡선은 구간이나 원 𝕊¹ 에서의 위상동형으로 매개화된다고 적는다(B Simple curves, curves.tex:52–60). 단순 L-주기 곡선의 조건(한 주기에서 단사)은 원으로 매개화되는 경우를 주기 매개화의 조건으로 옮긴 것이다. 원 곡선의 예 (7)은 출처의 단위원의 2π-주기 매개화와 같은 함수(중심과 반지름을 더한 것)이다."
  - ref: lebl-basic-analysis-2
    loc: "9.2절 Path integrals, 9.2.1소절 Piecewise smooth paths, Definition 9.2.1 (p.71)"
    checked: original
    note: "출처는 γ(a) = γ(b) 인 경로를 closed path 라 한다. (3)의 한 주기로 제한한 곡선은 이 뜻(벡터 미적분의 닫힌 곡선)으로 닫혀 있다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(단순 주기 곡선의 동치 꼴, 출처의 simple curve 정의 대조)"
updated: 2026-12-16
---

:::statement
구간과 닫힌구간은 [[interval]]의 것이고, $n$은 자연수이며, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선과 그 도함수, 성분 함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선과 $j$계 도함수 $\gamma^{(j)}$는 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이며, 정칙 곡선, 속력 $\lVert \gamma' \rVert$, 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이다. 실함수의 $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이다. 닫힌구간 위의 연속미분가능한 곡선과 닫힌 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 길이 $\ell(\gamma)$는 [[length-of-a-curve|곡선의 길이]]의 것이며, 실함수의 $p$-주기는 [[periodic-function|주기함수]]의 것이다. 방향 있는 적분 $\int_\alpha^\beta$는 [[oriented-integral]]의 것이다. $L\mathbb{Z}$는 정수 $m$에 대한 $mL$ 전체의 집합이다. 아래에서 $L$은 양의 실수이다.

**$L$-주기 곡선.** 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^n$이 모든 실수 $t$에서 $\gamma(t + L) = \gamma(t)$를 만족할 때 $\gamma$를 **$L$-주기 곡선**($L$-periodic curve)이라 하고, $L$을 $\gamma$의 **주기**라 한다. 주기는 양수만 말하며 가장 작은 것을 뜻하지 않는다. "$k$번 연속미분가능한 $L$-주기 곡선", "$L$-주기 정칙 곡선"처럼 다른 말과 함께 쓴다.

**단순 주기 곡선.** $L$-주기 곡선 $\gamma$가 $0 \le s < t < L$인 모든 실수 $s$, $t$에서 $\gamma(s) \ne \gamma(t)$를 만족할 때 $\gamma$를 **단순 $L$-주기 곡선**(simple $L$-periodic curve)이라 한다. 어떤 양수 $L$에 대하여 단순 $L$-주기 곡선인 곡선을 **단순 주기 곡선**이라 한다.

**한 주기의 길이.** $\gamma$가 $1$번 연속미분가능한 $L$-주기 곡선이면 실수 $\ell(\gamma|_{[0, L]})$를 $\gamma$의 **한 주기의 길이**라 한다((3)).

다음이 성립한다. 아래에서 $\gamma : \mathbb{R} \to \mathbb{R}^n$은 $L$-주기 곡선이다.

1. (성분과 정수배)
   - (i) 곡선 $\eta : \mathbb{R} \to \mathbb{R}^n$이 $L$-주기 곡선인 것은 정확히 모든 $i \in \{1, \dots, n\}$에서 성분 함수 $\eta_i : \mathbb{R} \to \mathbb{R}$가 [[periodic-function|주기함수]]의 뜻으로 $L$-주기일 때이다.
   - (ii) 모든 실수 $t$와 모든 정수 $m$에서 $\gamma(t + mL) = \gamma(t)$이다. 따라서 모든 자연수 $m$에서 $\gamma$는 $mL$-주기 곡선이다.
   - (iii) $a$가 실수이면 모든 실수 $t$에 대하여 $a + mL \le t < a + (m + 1)L$인 정수 $m$이 정확히 하나 있고, $t - mL \in [a, a + L)$이며 $\gamma(t) = \gamma(t - mL)$이다. 곧 $\gamma$의 값은 모두 $\gamma([a, a + L))$에 있다.
2. (도함수의 주기성) $k$가 자연수이고 $\gamma$가 $k$번 연속미분가능하면, $0 \le j \le k$인 모든 $j$에서 $\gamma^{(j)}$는 $L$-주기 곡선이고, 실함수 $\lVert \gamma' \rVert$는 $L$-주기이다. $\gamma$가 정칙 곡선이면 단위 접벡터 $\mathbf{t}_\gamma$도 $L$-주기 곡선이다.
3. (한 주기로의 제한과 그 길이) $\gamma$가 $1$번 연속미분가능하고 $a$가 실수라 하자.
   - (i) $\gamma|_{[a, a + L]}$은 $[a, a + L]$ 위의 연속미분가능한 곡선이고 닫힌 곡선이며, $\gamma'(a) = \gamma'(a + L)$이다. $\gamma$가 정칙 곡선이면 $\gamma|_{[a, a + L]}$의 도함수는 $0_{\mathbb{R}^n}$이 되지 않는다.
   - (ii) $\ell(\gamma|_{[a, a + L]}) = \int_a^{a + L} \lVert \gamma' \rVert = \ell(\gamma|_{[0, L]})$이다. 곧 한 주기의 길이는 시작점 $a$에 무관하다.
   - (iii) $m$이 자연수이면 $\ell(\gamma|_{[a, a + mL]}) = m\,\ell(\gamma|_{[0, L]})$이다.
4. (주기 곡선의 호의 길이 매개화) $k$가 자연수이고 $\gamma$가 $k$번 연속미분가능한 $L$-주기 정칙 곡선이며 $\ell = \ell(\gamma|_{[0, L]})$이라 하자. $t$에서의 값이 $s(t) = \int_0^t \lVert \gamma' \rVert$인 실함수 $s : \mathbb{R} \to \mathbb{R}$를 생각한다.
   - (i) $0 < \ell$이다. $s$는 $k$번 연속미분가능하고 $s' = \lVert \gamma' \rVert$이며 순증가이다. 모든 실수 $t$에서 $s(t + L) = s(t) + \ell$이고, $s(0) = 0$이며, $s : \mathbb{R} \to \mathbb{R}$는 전단사이다. $b > 0$이면 $s|_{[0, b]}$는 $\gamma|_{[0, b]}$의 [[arc-length-function|호의 길이 함수]]이다.
   - (ii) 역함수 $h : \mathbb{R} \to \mathbb{R}$는 $k$번 연속미분가능하고, 모든 실수 $u$에서 $h'(u) = \lVert \gamma'(h(u)) \rVert^{-1} > 0$이며 $h(u + \ell) = h(u) + L$이다.
   - (iii) $\gamma \circ h$는 $k$번 연속미분가능한 $\ell$-주기 정칙 곡선이고, 모든 실수 $u$에서 $\lVert (\gamma \circ h)'(u) \rVert = 1$이다.
   - (iv) $u$에서의 값이 $\gamma\bigl(h(\ell u / (2\pi))\bigr)$인 곡선 $\mathbb{R} \to \mathbb{R}^n$은 $k$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고, 속력은 늘 $\ell/(2\pi)$이며, 한 주기의 길이는 $\ell$이다.

   글자 $s$, $h$, $\ell$은 $\gamma$와 $L$에 따라 정해지는 이름이고, 다른 항목은 "주기 곡선의 (4)의 $h$"처럼 가리킨다.
5. (주기를 지키는 다시 매기기) $L'$이 양의 실수이고 $h : \mathbb{R} \to \mathbb{R}$가 함수라 하자.
   - (i) 모든 실수 $t$에서 $h(t + L') = h(t) + L$이거나, 모든 실수 $t$에서 $h(t + L') = h(t) - L$이면 $\gamma \circ h$는 $L'$-주기 곡선이다.
   - (ii) (i)의 경우에 $k$가 $0$ 이상인 정수이고 $\gamma$와 $h$가 $k$번 연속미분가능하면 $\gamma \circ h$도 그렇다. $\gamma$가 정칙 곡선이고 $1 \le k$이며 모든 $t$에서 $h'(t) \ne 0$이면 $\gamma \circ h$는 정칙 곡선이다.
   - (iii) $\gamma$와 $h$가 $1$번 연속미분가능하고, 모든 $t$에서 $0 < h'(t)$이며 $h(t + L') = h(t) + L$이거나, 모든 $t$에서 $h'(t) < 0$이며 $h(t + L') = h(t) - L$이면, $\gamma \circ h$의 한 주기의 길이 $\ell((\gamma \circ h)|_{[0, L']})$는 $\gamma$의 한 주기의 길이와 같다.
   - (iv) 특히 실수 $c$에 대하여 $t$에서의 값이 $\gamma(t + c)$인 곡선과 $\gamma(-t)$인 곡선은 $L$-주기 곡선이고, 양수 $c$에 대하여 $\gamma(ct)$인 곡선은 $(L/c)$-주기 곡선이다. $\gamma$가 $k$번 연속미분가능한 정칙 곡선이면 셋 다 $k$번 연속미분가능한 정칙 곡선이고 한 주기의 길이는 $\gamma$의 것과 같다.
6. (단순성)
   - (i) $\gamma$가 단순 $L$-주기 곡선인 것은 정확히 다음이 성립할 때이다. 모든 실수 $s$, $t$에서, $\gamma(s) = \gamma(t)$인 것은 정확히 $s - t \in L\mathbb{Z}$일 때이다.
   - (ii) $\gamma$가 단순 $L$-주기 곡선이면 모든 실수 $a$에서 $a \le s < t < a + L$인 실수 $s$, $t$는 $\gamma(s) \ne \gamma(t)$를 만족한다. 곧 $\gamma$를 $[a, a + L)$로 제한한 함수는 단사이다.
   - (iii) $\gamma$가 단순 $L$-주기 곡선이고 $m \ge 2$인 자연수이면 $\gamma$는 단순 $mL$-주기 곡선이 아니다. 상수 곡선 $\mathbb{R} \to \mathbb{R}^n$은 어떤 양수 $L$에 대해서도 단순 $L$-주기 곡선이 아니다.
7. (원) $p \in \mathbb{R}^2$이고 $r$가 양수이면 [[circle-curve|원 곡선]]의 $\tilde{c}_{p,r} : \mathbb{R} \to \mathbb{R}^2$는 모든 자연수 $k$에서 $k$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고, 단순 $2\pi$-주기 곡선이며, 한 주기의 길이는 $2\pi r$이다.
:::

:::english
$\mathbb{R}^n$ carries the standard inner product and norm; curves, $k$ times continuously differentiable curves, regular curves, the speed and the unit tangent vector $\mathbf{t}_\gamma$ are as in the earlier entries. $L > 0$.

**$L$-periodic curves.** A curve $\gamma : \mathbb{R} \to \mathbb{R}^n$ with $\gamma(t + L) = \gamma(t)$ for all $t$ is an **$L$-periodic curve**. It is a **simple $L$-periodic curve** if $\gamma(s) \ne \gamma(t)$ whenever $0 \le s < t < L$, and a **simple periodic curve** if it is a simple $L$-periodic curve for some $L$. For a $1$ time continuously differentiable $L$-periodic curve, $\ell(\gamma|_{[0, L]})$ is its **length of one period**.

1. (Components, integer multiples) $\gamma$ is $L$-periodic iff its components are; $\gamma(t + mL) = \gamma(t)$ for all integers $m$; every $t$ is uniquely $t_0 + mL$ with $t_0 \in [a, a + L)$.
2. (Derivatives) The derivatives $\gamma^{(j)}$, the speed and $\mathbf{t}_\gamma$ are $L$-periodic.
3. (One period) $\gamma|_{[a, a + L]}$ is a closed continuously differentiable curve with $\gamma'(a) = \gamma'(a + L)$; its length does not depend on $a$, and $\ell(\gamma|_{[a, a + mL]}) = m\,\ell(\gamma|_{[0, L]})$.
4. (Arc length) For a $k$ times continuously differentiable regular $L$-periodic curve with $\ell$ the length of one period, $s(t) = \int_0^t \lVert \gamma' \rVert$ is a $k$ times continuously differentiable strictly increasing bijection $\mathbb{R} \to \mathbb{R}$ with $s(t + L) = s(t) + \ell$; its inverse $h$ is $k$ times continuously differentiable with $h(u + \ell) = h(u) + L$; $\gamma \circ h$ is an $\ell$-periodic unit-speed regular curve; and the curve with value $\gamma(h(\ell u/2\pi))$ at $u$ is a $2\pi$-periodic regular curve of constant speed $\ell/2\pi$.
5. (Periodic reparametrization) If $h(t + L') = h(t) \pm L$, then $\gamma \circ h$ is $L'$-periodic, with the expected orders and regularity, and the same length of one period when $h$ is monotone in the matching direction. Translations, reversal $\gamma(-t)$ and rescaling $\gamma(ct)$ are special cases.
6. (Simplicity) $\gamma$ is a simple $L$-periodic curve iff $\gamma(s) = \gamma(t)$ exactly when $s - t \in L\mathbb{Z}$; then $\gamma$ is injective on every $[a, a + L)$; it is never a simple $mL$-periodic curve for $m \ge 2$, and constant curves are never simple.
7. (Circle) $\tilde{c}_{p,r}$ is a simple $2\pi$-periodic regular curve, $k$ times continuously differentiable for all $k$, with length of one period $2\pi r$.
:::

## 직관

원을 한 바퀴 도는 운동을 시간이 끝나지 않게 계속하면, 시각 $t$와 $t + 2\pi$에 같은 자리에 있습니다. 이렇게 $\mathbb{R}$ 전체에서 같은 길을 되풀이해 도는 곡선이 주기 곡선입니다. 닫힌구간 위의 닫힌 곡선(시작점 = 끝점)으로도 "닫힌 길"을 말할 수 있지만, 그때는 시작점에서 곡선이 매끄럽게 이어진다는 보장이 없습니다. 예를 들어 정사각형을 한 바퀴 도는 곡선은 시작점에서 꺾일 수 있습니다. 연속미분가능한 주기 곡선은 $\mathbb{R}$ 전체에서 미분가능하므로 어느 점도 "이음매"가 아니고, (3)의 (i)처럼 한 주기 끝의 속도와 처음의 속도가 저절로 같아집니다. 그래서 회전 지수나 등주 부등식처럼 한 바퀴 전체에 걸친 양을 다룰 때 시작점을 아무 데나 잡을 수 있습니다((3)의 (ii)).

단순 주기 곡선은 한 바퀴 도는 동안 같은 점을 두 번 지나지 않는 곡선입니다. 한 바퀴가 지나면 당연히 같은 점으로 돌아오므로, (6)의 (i)처럼 "같은 점에 있는 두 시각의 차는 주기의 정수배뿐"이라는 꼴로 말할 수 있습니다. 같은 길을 두 바퀴 도는 곡선 $\tilde{c}_{p,r}(2t)$는 $2\pi$-주기 곡선으로는 단순하지 않지만, $\pi$-주기 곡선으로 보면 단순합니다. 단순 $L$-주기 곡선인지는 $L$을 무엇으로 보느냐에 따라 달라집니다.

## 증명

:::idea
성분마다 [[periodic-function|주기함수]]의 사실을 쓰고, 도함수의 주기성은 $\gamma(t + L) = \gamma(t)$의 양변을 미분해 얻는다. 길이의 무관함은 [[integral-of-periodic-function|주기함수의 적분]]이다. 호의 길이 매개화는 벡터 미적분의 것과 같은 길이지만 $\mathbb{R}$ 전체에서 하므로, $s$의 전사를 $s(mL) = m\ell$과 상이 구간이라는 것으로 보인다. 단순성의 동치 꼴은 두 시각을 $[0, L)$로 옮겨 비교한다.
:::

:::hint
$s(t + L) - s(t) = \int_t^{t + L} \lVert \gamma' \rVert$이고 $\lVert \gamma' \rVert$는 연속인 $L$-주기 함수이다.
:::

:::proof
"곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], "정칙 (n)"은 [[regular-curve|정칙 곡선과 단위 접벡터]], "규칙 (n)"은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]], "주기 (n)"은 [[periodic-function|주기함수]], "길이 (n)"은 [[length-of-a-curve|곡선의 길이]]의 번호이다.

**(1).** (i) $\mathbb{R}^n$의 두 원소가 같은 것은 정확히 모든 $i$에서 값이 같을 때이고([[real-function-space|실숫값 함수의 공간]]), $\eta(t + L)$과 $\eta(t)$의 $i$에서의 값은 $\eta_i(t + L)$과 $\eta_i(t)$이다. (ii) (i)에 의해 각 $\gamma_i$는 $L$-주기이고, 주기 (2)에 의해 모든 정수 $m$에서 $\gamma_i(t + mL) = \gamma_i(t)$이며 자연수 $m$에서 $mL$은 $\gamma_i$의 주기이다. 성분을 모으면 된다. (iii) 주기 (4)의 (i)을 $p = L$에 쓰면 그런 정수 $m$이 정확히 하나 있다. 부등식에서 $mL$을 빼면 $a \le t - mL < a + L$이고, (ii)에 의해 $\gamma(t - mL) = \gamma(t - mL + mL) = \gamma(t)$이다.

**(2).** $t$에서의 값이 $t + L$인 함수 $g : \mathbb{R} \to \mathbb{R}$는 규칙 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하고 $g' = 1$이다. $\gamma \circ g = \gamma$이다. "$0 \le j \le k$이면 $\gamma^{(j)} \circ g = \gamma^{(j)}$"를 $j$에 대한 귀납으로 보인다. $j = 0$은 가정이다. $j < k$에서 성립하면, 곡선 (1)의 (ii)에 의해 $\gamma^{(j)}$는 연속미분가능하고 $(\gamma^{(j)})' = \gamma^{(j+1)}$이다. 곡선 (3)을 $\gamma^{(j)}$와 $g$에 쓰면 $(\gamma^{(j)} \circ g)'(t) = g'(t)\,\gamma^{(j+1)}(g(t)) = \gamma^{(j+1)}(t + L)$이고, 귀납 가정에 의해 왼쪽은 $(\gamma^{(j)})'(t) = \gamma^{(j+1)}(t)$이다. 따라서 $\gamma^{(j+1)} \circ g = \gamma^{(j+1)}$이다. 특히 $\gamma'$이 $L$-주기이므로 $\lVert \gamma'(t + L) \rVert = \lVert \gamma'(t) \rVert$이고, $\gamma$가 정칙이면 $\mathbf{t}_\gamma(t + L) = \lVert \gamma'(t + L) \rVert^{-1}\gamma'(t + L) = \mathbf{t}_\gamma(t)$이다.

**(3).** (i) 곡선 (1)의 (iv), (v)에 의해 $\gamma|_{[a, a + L]}$은 연속미분가능한 곡선이고 도함수는 $\gamma'|_{[a, a + L]}$이다. $\gamma(a + L) = \gamma(a)$이므로 닫힌 곡선이고, (2)에 의해 $\gamma'(a + L) = \gamma'(a)$이다. 정칙이면 도함수가 $0_{\mathbb{R}^n}$이 되지 않는 것은 제한해도 같다.

(ii) 길이의 정의와 (i)에 의해 $\ell(\gamma|_{[a, a + L]}) = \int_a^{a + L} \lVert \gamma'(t) \rVert\,dt$이다. 곡선 (1)의 (ii)에 의해 $\gamma'$은 $0$번 연속미분가능하고, 곡선 (1)의 (i)에 의해 $\gamma'$은 연속이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 $\lVert \gamma' \rVert$는 위상의 뜻으로 연속이고, [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 연속함수이며, (2)에 의해 $L$-주기이다. 연속함수는 $[0, L]$에서 적분가능하므로 [[integral-of-periodic-function|주기함수의 적분]]의 (5)에 의해 그 항목의 (1)을 $u = \lVert \gamma' \rVert$, $p = L$, $a_0 = 0$에 쓸 수 있고, $\int_a^{a + L} \lVert \gamma' \rVert = \int_0^L \lVert \gamma' \rVert = \ell(\gamma|_{[0, L]})$이다.

(iii) $m$에 대한 귀납이다. $m = 1$은 (ii)이다. $m$에서 성립하면 $a < a + mL < a + (m + 1)L$이므로 길이 (2)에 의해
$$
\begin{aligned}
&\ell(\gamma|_{[a, a + (m+1)L]}) \\
&= \ell(\gamma|_{[a, a + mL]}) \\
&\quad + \ell(\gamma|_{[a + mL, a + (m+1)L]})
\end{aligned}
$$
이다. 여기서 $\gamma|_{[a, a + (m+1)L]}$을 $[a + mL, a + (m+1)L]$로 제한한 것은 $\gamma|_{[a + mL, a + (m+1)L]}$이다. 귀납 가정과 (ii)에 의해 오른쪽은 $m\,\ell(\gamma|_{[0, L]}) + \ell(\gamma|_{[0, L]})$이다.

**(4).** (i) (3)의 (i)과 정칙 (1)의 (iv)에 의해 [[arc-length-function|호의 길이 함수]]의 (3)의 (i)을 $\gamma|_{[0, L]}$에 쓸 수 있고 $0 < \ell$이다. 정칙 (2)의 (i)에 의해 $\lVert \gamma' \rVert$는 $k - 1$번 연속미분가능하므로 연속함수이고, [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 (4)를 $I = \mathbb{R}$, 밑점 $0$에 쓰면 $s$는 미분가능한 함수이고 $s' = \lVert \gamma' \rVert$이다. $s'$이 $k - 1$번 연속미분가능하므로 규칙 (1)의 (ii)에 의해 $s$는 $k$번 연속미분가능하다. $s'$의 값은 모두 양수이므로 규칙 (7)에 의해 $s$는 순증가이고 $s(\mathbb{R})$는 구간이다. 같은 항목의 (1)에 의해 $s(t + L) - s(t) = \int_t^{t + L} \lVert \gamma' \rVert$이고 (3)의 (ii)에 의해 이것은 $\ell$이다. $s(0) = \int_0^0 \lVert \gamma' \rVert = 0$이다.

전사를 보인다. $s(t + L) = s(t) + \ell$에서 $t$ 자리에 $t - L$을 넣으면 $s(t - L) = s(t) - \ell$이다. 둘을 써서 정수 $m$이 $0$에서 커지는 쪽과 작아지는 쪽으로 각각 귀납하면 모든 정수 $m$에서 $s(mL) = m\ell$이다. 실수 $y$가 주어지면 주기 (4)의 (i)을 $p = \ell$, $a = 0$에 써서 $m\ell \le y < (m + 1)\ell$인 정수 $m$을 잡는다. $s(mL) = m\ell$과 $s((m+1)L) = (m + 1)\ell$은 구간 $s(\mathbb{R})$의 원소이므로 [[interval]]의 정의 (ii)에 의해(또는 $y = m\ell$이면 바로) $y \in s(\mathbb{R})$이다. 따라서 $s(\mathbb{R}) = \mathbb{R}$이고 $s : \mathbb{R} \to \mathbb{R}$는 전단사이다. $b > 0$이고 $0 \le t \le b$이면 $s(t) = \int_0^t \lVert (\gamma|_{[0, b]})' \rVert$이므로([[oriented-integral]]의 (5)) $s|_{[0, b]}$는 $\gamma|_{[0, b]}$의 호의 길이 함수이다.

(ii) 규칙 (8)을 $I = J = \mathbb{R}$, $f = s$에 쓰면 $h$는 $k$번 연속미분가능하고 $h' = 1/(s' \circ h)$, 곧 $h'(u) = \lVert \gamma'(h(u)) \rVert^{-1} > 0$이다. $u$가 실수이면 $s(h(u) + L) = s(h(u)) + \ell = u + \ell$이므로 $h(u + \ell) = h(u) + L$이다.

(iii) 곡선 (3)에 의해 $\gamma \circ h$는 $k$번 연속미분가능하고 $(\gamma \circ h)'(u) = h'(u)\,\gamma'(h(u))$이며, 그 노름은 $h'(u)\,\lVert \gamma'(h(u)) \rVert = 1$이다([[norm-in-inner-product-space|노름]]의 (3)). 따라서 정칙 곡선이다. (ii)와 (1)의 (ii)에 의해 $\gamma(h(u + \ell)) = \gamma(h(u) + L) = \gamma(h(u))$이므로 $\ell$-주기 곡선이다.

(iv) [[definition-of-pi|원주율]]에 의해 $\pi$는 양수이다. $g(u) = \ell u/(2\pi)$로 정한 $g$는 규칙 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하고 $g' = \ell/(2\pi) > 0$이며 $g(u + 2\pi) = g(u) + \ell$이다. 이 곡선은 $(\gamma \circ h) \circ g$이므로, (5)의 (i), (ii)(아래 (5)의 증명은 (4)를 쓰지 않는다)를 $\gamma \circ h$($\ell$-주기), $g$, $L' = 2\pi$에 쓰면 $k$번 연속미분가능한 $2\pi$-주기 정칙 곡선이다. 곡선 (3)에 의해 그 $u$에서의 미분계수는 $(\ell/(2\pi))\,(\gamma \circ h)'(g(u))$이고 노름은 $\ell/(2\pi)$이다. 한 주기의 길이는 $\int_0^{2\pi} \ell/(2\pi) = \ell$이다([[oriented-integral]]의 (4)).

**(5).** (i) 앞의 경우 $\gamma(h(t + L')) = \gamma(h(t) + L) = \gamma(h(t))$이고, 뒤의 경우 (1)의 (ii)를 $m = -1$로 써서 $\gamma(h(t) - L) = \gamma(h(t))$이다. (ii) 곡선 (3)에 의해 $\gamma \circ h$는 $k$번 연속미분가능하고, $1 \le k$이면 $(\gamma \circ h)'(t) = h'(t)\,\gamma'(h(t))$이다. $h'(t) \ne 0$이고 $\gamma'(h(t)) \ne 0_{\mathbb{R}^n}$이면 이 벡터는 $0_{\mathbb{R}^n}$이 아니다(노름이 $|h'(t)|\,\lVert \gamma'(h(t)) \rVert > 0$).

(iii) 앞의 경우를 보자. 규칙 (7)에 의해 $h$는 순증가이므로 $0 \le t \le L'$이면 $h(0) \le h(t) \le h(L') = h(0) + L$이다. 그래서 $h|_{[0, L']}$을 $[0, L']$에서 $[h(0), h(0) + L]$로 가는 함수로 볼 수 있고, 이 함수는 연속미분가능하며 끝점을 지키고 도함수가 양수이다. $(\gamma \circ h)|_{[0, L']} = \gamma|_{[h(0), h(0) + L]} \circ h|_{[0, L']}$이므로 길이 (5)의 (ii)에 의해 그 길이는 $\ell(\gamma|_{[h(0), h(0) + L]})$이고, (3)의 (ii)에 의해 $\ell(\gamma|_{[0, L]})$이다. 뒤의 경우는 $h$가 순감소이고 $h(L') = h(0) - L$이므로 $h|_{[0, L']}$이 $[h(0) - L, h(0)]$의 끝점을 맞바꾸고 도함수가 음수인 함수이며, 같은 길이 (5)의 (ii)와 (3)의 (ii)를 쓴다.

(iv) $t + c$, $-t$, $ct$는 규칙 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하고 도함수는 차례로 $1$, $-1$, $c$이며, $(t + L) + c = (t + c) + L$, $-(t + L) = (-t) - L$, $c(t + L/c) = ct + L$이다. (i)–(iii)을 쓴다.

**(6).** (i) $\gamma$가 단순 $L$-주기 곡선이라 하고 $s$, $t$가 실수라 하자. (1)의 (iii)을 $a = 0$으로 써서 $s = s_0 + jL$, $t = t_0 + qL$이고 $s_0$, $t_0 \in [0, L)$이며 $j$, $q$가 정수가 되게 한다. (1)의 (ii)에 의해 $\gamma(s) = \gamma(s_0)$, $\gamma(t) = \gamma(t_0)$이다. $s - t = mL$인 정수 $m$이 있으면 $s_0 - t_0 = (m - j + q)L$이고 $|s_0 - t_0| < L$이므로 정수 $m - j + q$의 절댓값은 $1$보다 작아 $0$이다. 그래서 $s_0 = t_0$이고 $\gamma(s) = \gamma(t)$이다. 거꾸로 $\gamma(s) = \gamma(t)$이면 $\gamma(s_0) = \gamma(t_0)$이다. $s_0 \ne t_0$이면 둘 가운데 작은 것과 큰 것이 단순 $L$-주기 곡선의 정의에 어긋나므로 $s_0 = t_0$이고 $s - t = (j - q)L \in L\mathbb{Z}$이다. 이제 거꾸로 동치 조건이 성립한다고 하자. $0 \le s < t < L$이면 $0 < t - s < L$이므로 $t - s$는 $L$의 정수배가 아니고(정수 $m$에서 $mL$은 $m \le 0$이면 $0$ 이하, $m \ge 1$이면 $L$ 이상이다), 따라서 $\gamma(s) \ne \gamma(t)$이다.

(ii) $a \le s < t < a + L$이면 $0 < t - s < L$이므로 (i)의 마지막 논법과 같이 $\gamma(s) \ne \gamma(t)$이다.

(iii) $0 < L < mL$이고 $\gamma(0) = \gamma(L)$이므로 $\gamma$는 단순 $mL$-주기 곡선이 아니다. 상수 곡선은 $0 < L/2 < L$에서 $\gamma(0) = \gamma(L/2)$이다.

**(7).** 정칙 (4)의 (ii)에 의해 $\tilde{c}_{p,r}$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고, [[circle-curve|원 곡선]]의 (1)의 (i)에 의해 $2\pi$-주기 곡선이다. 단순성을 (6)의 (i)로 보인다. $s - t \in 2\pi\mathbb{Z}$이면 (1)의 (ii)에 의해 $\tilde{c}_{p,r}(s) = \tilde{c}_{p,r}(t)$이다. 거꾸로 $\tilde{c}_{p,r}(s) = \tilde{c}_{p,r}(t)$이면 성분을 비교하고 $r \ne 0$으로 나누어 $\cos s = \cos t$, $\sin s = \sin t$이다. [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $\exp(is) = \exp(it)$이고, [[unit-circle-parametrization|단위원의 매개화]]의 (5)에 의해 $s - t \in 2\pi\mathbb{Z}$이다. 한 주기의 길이는 원 곡선의 (2)의 (i)을 $a = 0$, $b = 2\pi$에 써서 $\ell(\tilde{c}_{p,r}|_{[0, 2\pi]}) = 2\pi r$이다. $\blacksquare$
:::

## 예시와 반례

:::example[두 바퀴 도는 원]
$\gamma(t) = \tilde{c}_{p,r}(2t)$로 정한 곡선은 (5)의 (iv)를 $c = 2$로 써서 $\pi$-주기 정칙 곡선이고, (1)의 (ii)에 의해 $2\pi$-주기 곡선이기도 하다. $\gamma(0) = \gamma(\pi)$이고 $0 < \pi < 2\pi$이므로 $\gamma$는 단순 $2\pi$-주기 곡선이 아니다. 그러나 $\gamma(s) = \gamma(t)$인 것은 (7)과 (6)의 (i)에 의해 정확히 $2s - 2t \in 2\pi\mathbb{Z}$, 곧 $s - t \in \pi\mathbb{Z}$일 때이므로 다시 (6)의 (i)에 의해 $\gamma$는 단순 $\pi$-주기 곡선이다. $\pi$-주기 곡선으로서 한 주기의 길이는 $\int_0^{\pi} 2r = 2\pi r$이고, $2\pi$-주기 곡선으로 보면 (3)의 (iii)에 의해 $4\pi r$이다.
:::

:::counterexample[두 끝의 도함수가 다른 닫힌 곡선]
$\eta(t) = (t^2 - t, 0)$ ($t \in [0, 1]$)은 $[0, 1]$ 위의 연속미분가능한 닫힌 곡선이다($\eta(0) = \eta(1) = (0, 0)$). 그러나 $\eta'(0) = (-1, 0)$이고 $\eta'(1) = (1, 0)$이다. (3)의 (i)에 의해 $1$번 연속미분가능한 $1$-주기 곡선의 제한이면 두 끝의 도함수가 같아야 하므로, $\eta$는 어떤 $1$번 연속미분가능한 $1$-주기 곡선의 $[0, 1]$로의 제한도 아니다. 닫힌 곡선은 끝점의 위치만 맞추고 속도는 맞추지 않는다.
:::

## 확인 질문

:::check[$L$-주기 곡선의 한 주기의 길이를 $[0, L]$ 대신 $[3, 3 + L]$에서 재도 되는가?]
된다. (3)의 (ii)에 의해 모든 실수 $a$에서 $\ell(\gamma|_{[a, a + L]}) = \ell(\gamma|_{[0, L]})$이다. $\gamma$가 $1$번 연속미분가능해야 길이가 정해진다.
:::

:::check[(4)의 (i)에서 $s(\mathbb{R}) = \mathbb{R}$을 보일 때 주기성이 꼭 필요한가?]
이 증명에서는 주기성으로 $s(mL) = m\ell$을 얻어 $s$의 값이 위아래로 한없이 커진다는 것을 보였다. 주기가 아닌 정칙 곡선에서는 거짓일 수 있다. 예를 들어 $\rho(t) = \int_0^t (1 + x^2)^{-1}\,dx$로 두면 $\gamma(t) = (\rho(t), 0)$은 $\mathbb{R}$ 위의 정칙 곡선이고 속력은 $(1 + t^2)^{-1}$이며, $s = \rho$이다. $|t| \le 1$이면 $|\rho(t)| \le |t| \le 1$이고, $t > 1$이면 $\rho(t) \le 1 + \int_1^t x^{-2}\,dx = 2 - t^{-1} < 2$이며 음수 쪽도 같다. 따라서 $s$의 값은 모두 $(-2, 2)$에 있어 $s$는 $\mathbb{R}$로의 전사가 아니다.
:::
