---
title: 르장드르 변환
title_en: The Legendre Transform
aliases: [르장드르 변환, 한 변수 르장드르 변환, 르장드르 변환의 영의 부등식, Legendre transform, Legendre transformation]
kind: definition
field: real-analysis
msc: ["26A51", "26A24"]
level: undergrad
summary: 이계도함수가 양수인 함수 f 를 기울기 z 의 함수로 다시 적는 변환이다. 새 함수는 f 의 도함수의 상 위에서 정해지고, 그 도함수는 f 의 도함수의 역함수이며, 두 번 변환하면 f 로 돌아온다. 이계도함수가 양수라는 것만으로는 모든 실수가 기울기로 나온다고 할 수 없다.
requires: [interval, higher-derivative, rules-for-higher-derivatives-of-real-functions, continuously-differentiable, derivative-rules, chain-rule, derivative-and-monotonicity, inverse-of-strictly-monotone-function, derivative-of-inverse-function, convexity-by-derivatives, interior-extremum, extreme-value-theorem, image-and-preimage, mean-value-theorem, intermediate-value-theorem]
sources:
  - ref: zia-redish-mckay-legendre-transform
    loc: "THE MATHEMATICS OF THE LEGENDRE TRANSFORM 절, 식 (1)–(2) (p.2)과 식 (3)–(8) (p.3), 식 (14) (p.4), 상대론적 운동에너지의 예 (p.5)"
    checked: original
    note: "출처는 이계도함수가 양수인 매끄러운 F 에 대해 s = dF/dx 를 풀어 G(s) = s x(s) − F(x(s)) 로 정하고, x = dG/ds, 두 번 하면 돌아온다는 것, G + F = sx, 두 이계도함수의 곱이 1 이라는 것을 끌어낸다. 이 항목은 두 번 연속미분가능만 가정하고, 변환된 함수의 정의역을 도함수의 상으로 적는다. 부등식 (4)와 (5), 정의역에 관한 (6)의 증명은 이 항목에서 썼다. 예시 '제곱함수'는 p.4 의 이차함수와, 예시 '쌍곡선의 한 가지'는 p.5 의 상대론적 운동에너지에서 질량이 1 인 경우와 같은 대상이다."
  - ref: chua-variational-principles
    loc: "르장드르 변환 소절 (원고 285–433행)"
    checked: original
    note: "출처는 변환을 모든 p 에 걸친 zp − f(p) 의 상한으로 정한다. (5)에 의해, 도함수의 상에 든 z 에서는 그 상한이 이 항목의 값과 같다. 예시 '제곱함수'는 이 자리의 예와 같은 대상이고, '쌍곡선의 한 가지'는 이 자리의 원의 예를 거꾸로 변환한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$I$는 공집합이 아니고 최댓값도 최솟값도 갖지 않는 [[interval|구간]]이고, $f : I \to \mathbb{R}$는 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 뜻으로 $2$번 연속미분가능하며 모든 $p \in I$에서 $f''(p) > 0$이라 하자. $f''$은 [[higher-derivative|이계도함수]]이다. $f'$의 [[image-and-preimage|상]]을 $I^* = f'(I)$로 쓴다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $f'$은 순증가이므로, $z \in I^*$마다 $f'(p) = z$인 $p \in I$가 정확히 하나 있다. 그 $p$를 $\theta(z)$로 쓴다.

**르장드르 변환.** $z \in I^*$에서의 값이
$$
f^*(z) = z\,\theta(z) - f(\theta(z))
$$
인 함수 $f^* : I^* \to \mathbb{R}$를 $f$의 **르장드르 변환**(Legendre transform)이라 한다. $I^*$ 밖의 실수에서는 $f^*$를 정하지 않는다.

다음이 성립한다.

1. (정의역) $I^*$는 최댓값도 최솟값도 갖지 않는 구간이다. $\theta : I^* \to I$는 순증가인 전단사이고 [[continuously-differentiable|연속미분가능]]하며 $\theta'(z) = 1/f''(\theta(z))$이다.
2. (도함수) $f^*$는 $2$번 연속미분가능하고, 모든 $z \in I^*$에서
   $$
   \begin{gathered}
   (f^*)'(z) = \theta(z), \\
   (f^*)''(z) = \frac{1}{f''(\theta(z))} > 0
   \end{gathered}
   $$
   이다.
3. (두 번 하면 돌아온다) $f^*$도 위의 가정을 만족하고, 그 르장드르 변환 $(f^*)^*$의 정의역은 $I$이며 $(f^*)^* = f$이다.
4. (영의 부등식) $p \in I$이고 $z \in I^*$이면
   $$
   zp \le f(p) + f^*(z)
   $$
   이다. 등호가 성립하는 것은 정확히 $z = f'(p)$일 때이다.
5. (최댓값으로 쓰기) $z$가 실수라 하고 $p \in I$에서의 값이 $zp - f(p)$인 함수를 생각한다. $z \in I^*$이면 이 함수는 $\theta(z)$에서만 최댓값을 갖고 그 최댓값은 $f^*(z)$이다. $z \notin I^*$이면 이 함수는 최댓값을 갖지 않는다.
6. ($I^*$의 크기) $I = \mathbb{R}$라 하자. 양수 $m$이 있어 모든 $p$에서 $f''(p) \ge m$이면 $I^* = \mathbb{R}$이다. $f'' > 0$만으로는 $I^* = \mathbb{R}$이 나오지 않는다. $f(p) = \sqrt{1 + p^2}$이면 $I^* = (-1, 1)$이고 $f^*(z) = -\sqrt{1 - z^2}$이다.
:::

:::english
Let $I$ be a nonempty interval with no largest and no smallest element, and let $f : I \to \mathbb{R}$ be twice continuously differentiable with $f''(p) > 0$ for all $p \in I$. Write $I^* = f'(I)$ for the image of $f'$. Since $f'$ is strictly increasing, for each $z \in I^*$ there is exactly one $p \in I$ with $f'(p) = z$; denote it by $\theta(z)$.

**Legendre transform.** The function $f^* : I^* \to \mathbb{R}$ given by $f^*(z) = z\,\theta(z) - f(\theta(z))$ is called the *Legendre transform* of $f$. We do not define $f^*$ at real numbers outside $I^*$.

The following hold.

1. (Domain) $I^*$ is an interval with no largest and no smallest element. The map $\theta : I^* \to I$ is a strictly increasing bijection, is continuously differentiable, and $\theta'(z) = 1/f''(\theta(z))$.
2. (Derivatives) $f^*$ is twice continuously differentiable, and for all $z \in I^*$ we have $(f^*)'(z) = \theta(z)$ and $(f^*)''(z) = 1/f''(\theta(z)) > 0$.
3. (Applying it twice) $f^*$ also satisfies the hypotheses above, its Legendre transform $(f^*)^*$ has domain $I$, and $(f^*)^* = f$.
4. (Young's inequality) If $p \in I$ and $z \in I^*$, then $zp \le f(p) + f^*(z)$. Equality holds exactly when $z = f'(p)$.
5. (As a maximum) Let $z$ be real and consider the function with value $zp - f(p)$ at $p \in I$. If $z \in I^*$, this function attains its maximum only at $\theta(z)$, and the maximum is $f^*(z)$. If $z \notin I^*$, this function has no maximum.
6. (The size of $I^*$) Let $I = \mathbb{R}$. If there is a positive $m$ with $f''(p) \ge m$ for all $p$, then $I^* = \mathbb{R}$. The condition $f'' > 0$ alone does not give $I^* = \mathbb{R}$. If $f(p) = \sqrt{1 + p^2}$, then $I^* = (-1, 1)$ and $f^*(z) = -\sqrt{1 - z^2}$.
:::

## 직관

아래로 볼록한 그래프는 점들의 모임으로 볼 수도 있고, 접선들의 모임으로 볼 수도 있습니다. 기울기가 $z$인 접선은 하나뿐이므로, 기울기마다 그 접선이 세로축과 만나는 높이를 적어 두면 그래프를 되살릴 수 있습니다. 접점이 $p$이면 그 높이는 $f(p) - zp$입니다. 르장드르 변환은 이 높이에 음의 부호를 붙인 것입니다.

그래서 변환은 변수를 $p$에서 기울기 $z = f'(p)$로 바꿉니다. (2)는 거꾸로 $f^*$의 기울기가 원래의 $p$라고 말합니다. 두 함수의 도함수가 서로 역함수이므로, 한 번 더 바꾸면 처음으로 돌아옵니다.

조심할 것은 정의역입니다. 기울기로 나오지 않는 $z$에는 접선이 없고, 변환도 없습니다. $\sqrt{1 + p^2}$의 그래프는 멀리 가도 기울기가 $1$을 넘지 못합니다.

르장드르 기호나 르장드르 다항식과는 이름만 같습니다.

## 성질의 증명

:::idea
$\theta$는 순증가하는 $f'$의 역함수이다. $f^*$를 미분하면 $\theta'$이 든 두 항이 서로 지워진다. 부등식은 $f$의 그래프가 접선 위에 있다는 말을 옮긴 것이다.
:::

:::hint
$f^*(z) = z\,\theta(z) - f(\theta(z))$를 $z$로 미분하고, $f'(\theta(z)) = z$를 넣어 보라.
:::

:::proof
**(1).** $f'$은 연속이고 순증가이므로 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (4)에 의해 $I^*$는 구간이고, 같은 항목의 (2)에 의해 $f' : I \to I^*$는 전단사이며 그 역함수 $\theta$는 순증가이다. $z = f'(p) \in I^*$라 하자. $I$에 최댓값과 최솟값이 없으므로 $p_1 < p < p_2$인 $p_1$, $p_2 \in I$가 있고 $f'(p_1) < z < f'(p_2)$이다. 따라서 $z$는 $I^*$의 최댓값도 최솟값도 아니다. $f'$은 연속미분가능하고 그 도함수 $f''$은 $0$이 되지 않으므로 [[derivative-of-inverse-function|역함수의 미분]]의 (2)에 의해 $\theta$는 연속미분가능하고 $\theta'(z) = 1/f''(\theta(z))$이다.

**(2).** [[derivative-rules|미분의 계산 규칙]]과 [[chain-rule|연쇄법칙]]에 의해 $f^*$는 미분가능하고
$$
\begin{aligned}
(f^*)'(z) &= \theta(z) + z\,\theta'(z) \\
&\quad - f'(\theta(z))\,\theta'(z) \\
&= \theta(z)
\end{aligned}
$$
이다. $f'(\theta(z)) = z$를 썼다. (1)에 의해 $\theta$가 연속미분가능하므로 $f^*$는 $2$번 연속미분가능하고 $(f^*)'' = \theta'$이다. $f'' > 0$이므로 이 값은 양수이다.

**(3).** (1)과 (2)에 의해 $f^*$와 $I^*$는 가정을 만족한다. $(f^*)' = \theta$이고 $\theta(I^*) = I$이므로 $(f^*)^*$의 정의역은 $I$이다. $p \in I$에 대하여 $\theta(z) = p$인 $z$는 $f'(p)$이다. 따라서
$$
\begin{aligned}
(f^*)^*(p) &= p\,f'(p) - f^*(f'(p)) \\
&= p\,f'(p) \\
&\quad - \bigl(f'(p)\,p - f(p)\bigr) \\
&= f(p)
\end{aligned}
$$
이다.

**(4).** $c = \theta(z)$로 두면 $f'(c) = z$이다. $f'' > 0$이므로 [[convexity-by-derivatives|도함수와 볼록함수]]의 (4)에 의해 $f$는 순볼록이고, 같은 항목의 (1)에 의해 $p \ne c$이면 $f(c) + z(p - c) < f(p)$이다. $p = c$이면 양쪽이 같다. $f^*(z) = zc - f(c)$이므로 이 부등식은 $zp < f(p) + f^*(z)$이다. 등호는 $p = c$일 때, 곧 $z = f'(p)$일 때만 성립한다.

**(5).** $z \in I^*$이면 (4)에 의해 모든 $p \in I$에서 $zp - f(p) \le f^*(z)$이고 등호는 $p = \theta(z)$에서만 성립한다. 이제 $z$가 실수이고 이 함수가 $c \in I$에서 [[extreme-value-theorem|최댓값]]을 갖는다고 하자. $I$에 최댓값과 최솟값이 없으므로 $c$보다 작은 원소와 큰 원소가 $I$에 있고, [[interior-extremum|안쪽 점의 극값]]의 (1)과 (3)에 의해 $c$에서의 미분계수 $z - f'(c)$는 $0$이다. 따라서 $z = f'(c) \in I^*$이다. 그러므로 $z \notin I^*$이면 최댓값이 없다.

**(6).** $f'' \ge m$이라 하고 $z$가 실수라 하자. [[mean-value-theorem|평균값 정리]]를 $f'$에 쓰면 $p > 0$일 때 $f'(p) \ge f'(0) + mp$이고 $f'(-p) \le f'(0) - mp$이다. $p$를 $mp > |z - f'(0)|$이게 잡으면 $f'(-p) < z < f'(p)$이고, [[intermediate-value-theorem|사잇값 정리]]에 의해 $z \in I^*$이다.

$f(p) = \sqrt{1 + p^2}$이면 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (6)에 의해 $f$는 $2$번 연속미분가능하고
$$
\begin{gathered}
f'(p) = \frac{p}{\sqrt{1 + p^2}}, \\
f''(p) = \frac{1}{(1 + p^2)\sqrt{1 + p^2}} > 0
\end{gathered}
$$
이다. $f'(p)^2 = 1 - \dfrac{1}{1 + p^2} < 1$이므로 $I^* \subseteq (-1, 1)$이다. $|z| < 1$이면 $p = z/\sqrt{1 - z^2}$에서 $1 + p^2 = 1/(1 - z^2)$이고 $f'(p) = z$이다. 따라서 $I^* = (-1, 1)$, $\theta(z) = z/\sqrt{1 - z^2}$이고
$$
\begin{aligned}
f^*(z) &= \frac{z^2}{\sqrt{1 - z^2}} - \frac{1}{\sqrt{1 - z^2}} \\
&= -\sqrt{1 - z^2}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[제곱함수]
$a > 0$이고 $f(p) = \tfrac{1}{2}ap^2$, $I = \mathbb{R}$이면 $f'(p) = ap$이므로 $\theta(z) = z/a$이고 $f^*(z) = \tfrac{1}{2a}z^2$입니다. (4)는 $zp \le \tfrac{1}{2}ap^2 + \tfrac{1}{2a}z^2$이고, $a = 1$이면 $f^*$와 $f$는 같은 식입니다. 정리하면 $(ap - z)^2 \ge 0$입니다.
:::

:::example[쌍곡선의 한 가지]
$y = \sqrt{1 + p^2}$의 그래프는 쌍곡선의 위쪽 가지입니다. 변환은 $f^*(z) = -\sqrt{1 - z^2}$이고 그 그래프는 반원에서 양 끝을 뺀 것입니다. (4)에 의해 $|z| < 1$이면 모든 실수 $p$에서 $zp + \sqrt{1 - z^2} \le \sqrt{1 + p^2}$입니다. $z = \tfrac{3}{5}$, $p = \tfrac{3}{4}$이면 왼쪽은 $\tfrac{9}{20} + \tfrac{4}{5} = \tfrac{5}{4}$이고 오른쪽도 $\tfrac{5}{4}$입니다.
:::

:::example[지수함수]
$f = \exp$, $I = \mathbb{R}$이면 $f' = \exp$이므로 $I^*$는 양수 전체입니다. $\theta(z) = \ln z$이고 $f^*(z) = z\ln z - z$입니다. $f^*$의 도함수는 $\ln z$이고 이계도함수는 $1/z$입니다.
:::

:::counterexample[이계도함수가 0인 점이 있는 예]
$f(p) = \tfrac{1}{4}p^4$은 순볼록이고 $f'(p) = p^3$은 순증가이지만 $f''(0) = 0$입니다. 이 항목의 가정에 맞지 않습니다. 같은 식으로 $\theta(z)$를 정하면 $z \ge 0$에서 $\theta(z) = z^{1/3}$이고, 이 함수는 $0$에서 미분가능하지 않습니다. 그래서 (1)의 연속미분가능이 깨집니다.
:::

:::counterexample[도함수가 순증가가 아닌 예]
$f(p) = \tfrac{1}{4}(p^2 - 1)^2$이면 $f'(p) = p^3 - p$이고 $f'(-1) = f'(0) = f'(1) = 0$입니다. 기울기가 $0$인 점이 셋이어서 $\theta(0)$을 정할 수 없습니다. 식 $zp - f(p)$의 값도 $z = 0$에서 $p = \pm 1$이면 $0$, $p = 0$이면 $-\tfrac{1}{4}$로 서로 다릅니다.
:::

## 확인 질문

:::check[$f$에 상수 $c$를 더하면 르장드르 변환은 어떻게 바뀌는가?]
$f'$이 그대로이므로 $I^*$와 $\theta$도 그대로입니다. $f^*(z) = z\,\theta(z) - f(\theta(z)) - c$이므로 $c$만큼 줄어듭니다.
:::

:::check[$z = 2$일 때 $2p - \sqrt{1 + p^2}$은 왜 최댓값을 갖지 않는가?]
$2$는 $\sqrt{1 + p^2}$의 도함수의 상 $(-1, 1)$에 들지 않으므로 (5)에 의해 최댓값이 없습니다. 직접 보면 도함수 $2 - p/\sqrt{1 + p^2}$이 늘 $1$보다 크므로, $p$를 키울수록 값이 끝없이 커집니다.
:::
