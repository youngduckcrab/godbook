---
title: 곡선의 다시 매기기
title_en: Reparametrization of a Curve
aliases: [다시 매기기, 재매개화, 끝점을 지키는 다시 매기기, 끝점을 맞바꾸는 다시 매기기, 일차 다시 매기기, reparametrization, linear reparametrization]
kind: proposition
field: real-analysis
msc: ["26B05", "26A24"]
level: undergrad
summary: "연속미분가능한 곡선 γ : [a, b] → ℝⁿ 과 연속미분가능한 함수 h : [c, d] → [a, b] 의 합성 γ ∘ h 는 연속미분가능한 곡선이고 (γ ∘ h)′(s) = h′(s)γ′(h(s)) 이다. h 가 전단사이거나 도함수가 0 이 아니기를 요구하지 않는다. h 가 끝점을 지키거나 맞바꾸면 상이 같고 시작점·끝점이 따라 정해지며, h(c) = h(d) 이면 닫힌 곡선이 된다. 일차함수로 다시 매기는 경우를 함께 진술한다."
requires: [function, function-composition, vector-space-basic-properties, image-and-preimage, interval, real-number-arithmetic, order-properties-of-reals, real-valued-function, real-function-space, continuously-differentiable, continuous-function, intermediate-value-theorem, curves-and-mean-value-inequality, continuity-of-maps-into-rn, curve-on-a-closed-interval]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2절 Path integrals, 9.2.1소절 Example 9.2.4, Definition 9.2.5, Proposition 9.2.6 과 그 증명 (pp.73–74); 9.2.2소절 Example 9.2.11 (p.75); 9.2.4소절 Exercise 9.2.2 (p.80)"
    checked: original
    note: "출처 Definition 9.2.5 는 매끄러운 경로 γ : [a, b] → ℝⁿ 과, 연속미분가능하고 전단사이며 모든 점에서 h′(t) ≠ 0 인 h : [c, d] → [a, b] 의 합성 γ ∘ h 를 매끄러운 재매개화(smooth reparametrization)라 하고, h 가 강한 증가이면 방향을 지킨다(preserve orientation), 그렇지 않으면 뒤집는다(reverse)고 한다. 출처는 그 뒤 문단에서 조각마다 매끄러운 h 를 풀어 쓰며 'h 가 전단사이므로 강한 증가이거나 강한 감소'라고 적고, 이 문장의 근거는 그 자리에 적지 않는다. 같은 자리의 문장 '재매개화는 같은 집합의 다른 경로', 곧 (γ ∘ h)([c, d]) = γ([a, b]) 는 (2)의 (i)(ii)의 상의 같음과 같은 내용이다. 이 항목의 (1)은 h 가 연속미분가능하기만 하면 되는 꼴이고(전단사와 h′ ≠ 0 을 요구하지 않는다), 끝점을 지키는지 맞바꾸는지를 h(c), h(d) 의 값으로만 나눈다((2)). 출처 Proposition 9.2.6 은 조각마다 매끄러운 경로의 조각마다 매끄러운 재매개화가 다시 조각마다 매끄러운 경로라는 것이고, 증명은 방향을 지키는 경우만 하고 뒤집는 경우는 Exercise 9.2.2 로 둔다. 그 증명의 연쇄법칙의 식 (γ ∘ h)′ = γ′(h)h′ 은 (1)의 식과 같다. (3)의 일차 다시 매기기는 출처 Example 9.2.4 가 그래프 경로를 [0, 1] 위로 옮길 때 쓰는 함수, 곧 t 에서의 값이 (1 − t)a + tb 인 함수 [0, 1] → [a, b] 와 같다((3)의 λ 에서 c = 0, d = 1 인 경우). 출처 Example 9.2.11(p.75)의 α(t) = (cos(2πt), sin(2πt)) (t ∈ [0, 1]) 는 γ(t) = (cos t, sin t) (t ∈ [0, 2π]) 를 t 에서의 값이 2πt 인 함수로 다시 매긴 것으로 (3)의 λ 꼴(c = 0, d = 1, [a, b] = [0, 2π])이고, 출처는 이것을 매끄러운 재매개화라 부른다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 길이 계산과 출처 정의를 표본 확인했다."
added: 2026-12-03
---

:::statement
닫힌구간은 [[interval]]의 것이고, 실함수의 연속미분가능과 도함수는 [[continuously-differentiable|연속미분가능한 함수]]의 것이며, 합성은 [[function-composition|함수의 합성]]의 것이다. $n$은 자연수이고, $\mathbb{R}^n$의 곡선과 그 미분계수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이며, 연속미분가능한 곡선과 그 시작점, 끝점, 상, 닫힌 곡선, 뒤집은 곡선 $\gamma^-$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이다. 아래에서 $a < b$이고 $\gamma : [a, b] \to \mathbb{R}^n$은 $[a, b]$ 위의 연속미분가능한 곡선이며, $c < d$인 실수 $c$, $d$와 함수 $h : [c, d] \to [a, b]$에 대하여, $h$를 $[c, d]$ 위의 실함수로 본 것이 연속미분가능하다고 하자. $\gamma \circ h : [c, d] \to \mathbb{R}^n$을 $\gamma$를 $h$로 **다시 매긴 곡선**(reparametrized curve)이라 한다.

1. (도함수) $\gamma \circ h$는 $[c, d]$ 위의 연속미분가능한 곡선이고, 모든 $s \in [c, d]$에서
   $$
   (\gamma \circ h)'(s) = h'(s)\,\gamma'(h(s))
   $$
   이다. 시작점은 $\gamma(h(c))$, 끝점은 $\gamma(h(d))$이고, 상은 $\gamma$의 상의 부분집합이다.
2. (끝점과 상)
   - (i) $h(c) = a$이고 $h(d) = b$이면 $h([c, d]) = [a, b]$이고, $\gamma \circ h$는 $\gamma$와 시작점, 끝점, 상이 같다. 이런 $h$를 **끝점을 지키는** 다시 매기기라 한다.
   - (ii) $h(c) = b$이고 $h(d) = a$이면 $h([c, d]) = [a, b]$이고, $\gamma \circ h$의 시작점은 $\gamma(b)$, 끝점은 $\gamma(a)$이며 상은 $\gamma$의 상과 같다. 이런 $h$를 **끝점을 맞바꾸는** 다시 매기기라 한다.
   - (iii) $h(c) = h(d)$이면 $\gamma \circ h$는 닫힌 곡선이다.
3. (**일차 다시 매기기**) $r = (b - a)(d - c)^{-1}$로 두면 $r$은 양수이다. $s$에서의 값이 차례로
   $$
   \begin{aligned}
   \lambda(s) &= a + (s - c)r, \\
   \mu(s) &= b - (s - c)r
   \end{aligned}
   $$
   인 함수 $\lambda$, $\mu$는 $[c, d]$에서 $[a, b]$로 가는 연속미분가능한 함수이고, 그 도함수는 값이 차례로 $r$, $-r$인 상수함수이다. $\lambda$는 끝점을 지키고 $\mu$는 끝점을 맞바꾼다. 따라서 모든 $s \in [c, d]$에서
   $$
   \begin{aligned}
   (\gamma \circ \lambda)'(s) &= r\,\gamma'(\lambda(s)), \\
   (\gamma \circ \mu)'(s) &= -r\,\gamma'(\mu(s))
   \end{aligned}
   $$
   이다. $[c, d] = [a, b]$이면 $r = 1$이고 $\lambda$는 항등함수이며 $\gamma \circ \lambda = \gamma$, $\gamma \circ \mu = \gamma^-$이다. 글자 $r$, $\lambda$, $\mu$는 이 번호 안의 이름이다.
4. (다시 매기기의 다시 매기기) $e < f$인 실수 $e$, $f$와 함수 $g : [e, f] \to [c, d]$를 $[e, f]$ 위의 실함수로 본 것이 연속미분가능하면, $h \circ g : [e, f] \to [a, b]$도 그렇고 $(\gamma \circ h) \circ g = \gamma \circ (h \circ g)$이다.
:::

:::english
Closed intervals, continuous differentiability of real functions and composition are as before. $n$ is a natural number; curves in $\mathbb{R}^n$, their derivatives, continuously differentiable curves and their initial points, terminal points, images, closed curves and reversed curves $\gamma^-$ are those of the earlier entries. Let $a < b$, let $\gamma : [a, b] \to \mathbb{R}^n$ be a continuously differentiable curve, let $c < d$, and let $h : [c, d] \to [a, b]$ be a function that is continuously differentiable as a real function on $[c, d]$. The curve $\gamma \circ h$ is called the curve **reparametrized** by $h$.

1. (Derivative) $\gamma \circ h$ is a continuously differentiable curve on $[c, d]$ with $(\gamma \circ h)'(s) = h'(s)\gamma'(h(s))$ for all $s$. Its initial point is $\gamma(h(c))$, its terminal point $\gamma(h(d))$, and its image is a subset of the image of $\gamma$.
2. (Endpoints and image) (i) If $h(c) = a$ and $h(d) = b$, then $h([c, d]) = [a, b]$ and $\gamma \circ h$ has the same initial point, terminal point and image as $\gamma$; $h$ is said to **keep the endpoints**. (ii) If $h(c) = b$ and $h(d) = a$, then $h([c, d]) = [a, b]$, the initial point of $\gamma \circ h$ is $\gamma(b)$, its terminal point $\gamma(a)$, and its image is that of $\gamma$; $h$ is said to **swap the endpoints**. (iii) If $h(c) = h(d)$, then $\gamma \circ h$ is a closed curve.
3. (**Linear reparametrizations**) Put $r = (b - a)(d - c)^{-1} > 0$. The functions $\lambda(s) = a + (s - c)r$ and $\mu(s) = b - (s - c)r$ are continuously differentiable functions from $[c, d]$ to $[a, b]$ with constant derivatives $r$ and $-r$; $\lambda$ keeps and $\mu$ swaps the endpoints, and the derivatives of $\gamma \circ \lambda$ and $\gamma \circ \mu$ are given accordingly. If $[c, d] = [a, b]$, then $r = 1$, $\lambda$ is the identity, $\gamma \circ \lambda = \gamma$ and $\gamma \circ \mu = \gamma^-$.
4. (Reparametrizing again) If $e < f$ and $g : [e, f] \to [c, d]$ is continuously differentiable as a real function, then so is $h \circ g : [e, f] \to [a, b]$, and $(\gamma \circ h) \circ g = \gamma \circ (h \circ g)$.
:::

## 직관

곡선을 다시 매기는 것은 같은 길을 다른 시계로 걷는 것입니다. 시각 $s$에 원래 곡선의 시각 $h(s)$의 자리에 있도록 걸으면, 그 순간의 속도는 원래 속도 $\gamma'(h(s))$에 시계가 도는 빠르기 $h'(s)$를 곱한 것입니다((1)). 이것은 성분마다 한 변수 함수의 연쇄법칙입니다.

이 식에는 $h$가 전단사이거나 $h'$이 $0$이 아니라는 가정이 필요 없습니다. 시계가 잠시 멈추어도($h'(s) = 0$), 거꾸로 돌아도($h'(s) < 0$), 같은 자리를 여러 번 오가도 식은 그대로 성립합니다. 끝점을 지키는지 맞바꾸는지는 출발과 도착의 시각에서 $h$의 값만 보면 정해집니다((2)).

## 증명

:::idea
(1)은 성분 $\gamma_k$마다 해석학 입문의 합성 규칙 $(\gamma_k \circ h)' = (\gamma_k' \circ h)h'$을 쓰는 것입니다. (2)의 상이 같다는 것은 $h$가 $[a, b]$의 모든 값을 갖는다는 것이고, 사잇값 정리입니다.
:::

:::hint
(2)의 (i)에서 $t \in [a, b]$이면 $h(c) = a \le t \le b = h(d)$이므로 사잇값 정리의 닫힌 꼴에 의해 $h(s) = t$인 $s \in [c, d]$가 있습니다.
:::

:::proof
"연속미분 (n)"은 [[continuously-differentiable|연속미분가능한 함수]]의 번호, "곡선 (n)"은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 번호이다. $\mathbb{R}^n$의 두 원소는 모든 $k$에서 값이 같을 때 같고 스칼라배는 값마다의 곱이다([[real-function-space|실숫값 함수의 공간]]). 곡선의 미분계수의 $k$번째 값은 성분 함수의 미분계수이고, 곡선이 연속미분가능한 것은 모든 성분 함수가 연속미분가능할 때이다([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 정의).

**1의 증명.** $k \in \{1, \dots, n\}$이라 하자. $\gamma \circ h$의 $k$번째 성분 함수는 $s$에서의 값이 $\gamma(h(s))_k = \gamma_k(h(s))$이므로 $\gamma_k \circ h$이다. $\gamma_k : [a, b] \to \mathbb{R}$와 $h : [c, d] \to [a, b]$가 연속미분가능하므로 연속미분 (5)를 $I_1 = [c, d]$, $I_2 = [a, b]$, $g = h$, $f = \gamma_k$에 쓰면 $\gamma_k \circ h$는 연속미분가능하고 모든 $s$에서 $(\gamma_k \circ h)'(s) = \gamma_k'(h(s))\,h'(s)$이다. 모든 성분 함수가 연속미분가능하므로 $\gamma \circ h$는 연속미분가능하다. $c < d$이므로 $\gamma \circ h$는 $[c, d]$ 위의 연속미분가능한 곡선이다. $(\gamma \circ h)'(s)$와 $h'(s)\gamma'(h(s))$는 모든 $k$에서 값이 $h'(s)\gamma_k'(h(s))$로 같으므로 같다. 시작점은 $(\gamma \circ h)(c) = \gamma(h(c))$, 끝점은 $\gamma(h(d))$이다. $s \in [c, d]$이면 $h(s) \in [a, b]$이므로 $\gamma(h(s)) \in \gamma([a, b])$이다.

**2의 증명.** (i)과 (ii)에서 먼저 $h([c, d]) = [a, b]$를 보인다. $h$의 값은 $[a, b]$에 있으므로 $h([c, d]) \subseteq [a, b]$이다. 연속미분 (1)에 의해 실함수 $h$는 [[continuous-function|연속함수]]이다. $t \in [a, b]$라 하자. (i)이면 $h(c) = a \le t \le b = h(d)$이고, (ii)이면 $h(d) = a \le t \le b = h(c)$이다. 어느 경우든 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $h(s) = t$인 $s \in [c, d]$가 있다. 따라서 $[a, b] \subseteq h([c, d])$이다. 이제 상은 $(\gamma \circ h)([c, d]) = \gamma(h([c, d])) = \gamma([a, b])$이다. 시작점과 끝점은 (1)에 의해 $\gamma(h(c))$, $\gamma(h(d))$이고, (i)에서는 $\gamma(a)$, $\gamma(b)$, (ii)에서는 $\gamma(b)$, $\gamma(a)$이다. (iii) $h(c) = h(d)$이면 (1)에 의해 시작점 $\gamma(h(c))$와 끝점 $\gamma(h(d))$가 같다.

**3의 증명.** $0 < b - a$, $0 < d - c$이므로 [[order-properties-of-reals|실수의 순서 성질]]에 의해 $0 < r$이다. $c \le s \le d$이면 $0 \le s - c \le d - c$이므로 순서 성질에 의해 $0 \le (s - c)r \le (d - c)r = b - a$이고, 따라서 $a \le \lambda(s) = a + (s - c)r \le b$, $a \le \mu(s) = b - (s - c)r \le b$이다. 그래서 $\lambda$, $\mu$를 $[c, d]$에서 $[a, b]$로의 함수로 볼 수 있다. $\lambda(s) = rs + (a - rc)$이고 $\mu(s) = (-r)s + (b + rc)$이므로 연속미분 (4)에 의해 둘은 연속미분가능하고 도함수는 값이 $r$, $-r$인 상수함수이다. $\lambda(c) = a$, $\lambda(d) = a + (b - a) = b$이고 $\mu(c) = b$, $\mu(d) = b - (b - a) = a$이다. 도함수의 식은 (1)이다. $[c, d] = [a, b]$이면 $r = 1$이므로 $\lambda(s) = a + (s - a) = s$이고 $\mu(s) = b - (s - a) = a + b - s$이다. 따라서 $\gamma \circ \lambda = \gamma$이고, 모든 $s$에서 $(\gamma \circ \mu)(s) = \gamma(a + b - s) = \gamma^-(s)$이다(곡선 (4)의 정의).

**4의 증명.** $g$의 값은 $[c, d]$에 있고 $h$의 값은 $[a, b]$에 있으므로 $h \circ g : [e, f] \to [a, b]$이다. 연속미분 (5)를 $I_1 = [e, f]$, $I_2 = [c, d]$, $g$, $f = h$에 쓰면 $h \circ g$는 연속미분가능하다. 모든 $s \in [e, f]$에서 $((\gamma \circ h) \circ g)(s) = \gamma(h(g(s))) = (\gamma \circ (h \circ g))(s)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[두 배로 느리게 걷기]
$\gamma : [0, 1] \to \mathbb{R}^n$이 연속미분가능한 곡선이고 $c = 0$, $d = 2$이면 (3)의 $\lambda$는 $\lambda(s) = s/2$입니다. $\gamma \circ \lambda$는 같은 길을 두 배의 시간에 걷는 곡선이고, (3)의 $r$은 $1/2$이므로 $(\gamma \circ \lambda)'(s) = \frac{1}{2}\gamma'(s/2)$입니다.
:::

:::example[단조가 아닌 다시 매기기]
$h(s) = 4s^3 - 4s^2 + s = s(2s - 1)^2$로 정한 $h : [0, 1] \to \mathbb{R}$를 봅시다. $h'(s) = 12s^2 - 8s + 1 = (2s - 1)(6s - 1)$이므로 $h$는 $[0, 1/6]$에서 증가해 $h(1/6) = 2/27$에 이르고, $[1/6, 1/2]$에서 감소해 $h(1/2) = 0$이 되었다가, $[1/2, 1]$에서 증가해 $h(1) = 1$에 이릅니다. 그래서 $h$의 값은 모두 $[0, 1]$에 있고, $h(0) = 0$, $h(1) = 1$이므로 $h$는 끝점을 지키는 다시 매기기입니다. $p$, $q \in \mathbb{R}^n$에 대하여 $\sigma_{p,q} \circ h$는 (1)에 의해 연속미분가능한 곡선이고 도함수는 $h'(s)(q - p)$입니다. 이 곡선은 선분을 따라 $p$에서 조금 나갔다가 $p$로 돌아온 뒤 다시 $q$까지 가며, (2)에 의해 상은 그대로 선분입니다. $h$는 단사가 아니고 $h'(1/6) = h'(1/2) = 0$입니다.
:::

:::example[끝점이 같은 다시 매기기]
$h(s) = 4s(1 - s)$로 정한 $h : [0, 1] \to [0, 1]$는 연속미분가능하고 $h(0) = h(1) = 0$입니다. ($0 \le s \le 1$이면 $4s(1 - s) = 1 - (2s - 1)^2$이 $0$과 $1$ 사이에 있습니다.) (2)의 (iii)에 의해 $\sigma_{p,q} \circ h$는 닫힌 곡선이고, $p$에서 $q$까지 갔다가 $p$로 돌아옵니다.
:::

## 확인 질문

:::check[(2)의 (i)에서 $h$가 끝점을 지키면 $h$는 늘 증가함수인가?]
아닙니다. 예시 '단조가 아닌 다시 매기기'의 $h$는 $h(0) = 0$, $h(1) = 1$이지만 $[1/6, 1/2]$에서 감소합니다. (2)는 $h(c)$와 $h(d)$의 값만 봅니다.
:::

:::check[$\gamma \circ h$의 도함수가 어떤 점에서 $0$이 되는 것은 언제인가?]
(1)에 의해 $(\gamma \circ h)'(s) = h'(s)\gamma'(h(s))$이므로 $h'(s) = 0$이거나 $\gamma'(h(s)) = 0_{\mathbb{R}^n}$일 때입니다. [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B3), (B4), (B6)에 의해 실수와 벡터의 곱이 영벡터인 것은 정확히 실수가 $0$이거나 벡터가 영벡터일 때이기 때문입니다.
:::
