---
title: 월리스 적분
title_en: Wallis Integrals
aliases: [Wallis integrals, 월리스 적분의 점화식, W_n]
kind: definition
field: real-analysis
msc: ["26A42", "33B10"]
level: undergrad
summary: 0 이상인 정수 n 에 대하여 0 부터 π/2 까지의 (sin t)^n 의 적분을 n 번째 월리스 적분 W_n 이라 한다. W_0 = π/2, W_1 = 1 이고, 같은 적분을 (cos t)^n 으로 써도 되며, W_n 은 감소하고, 부분적분으로 n W_n = (n − 1) W_(n−2) 를 얻으며, 그 곱 n W_n W_(n−1) 은 늘 π/2 이다.
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, power-function-is-continuous, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, continuously-differentiable, riemann-integral, oriented-integral, linearity-of-the-integral, monotonicity-of-the-integral, fundamental-theorem-of-calculus-first-form, integration-by-parts, change-of-variables]
sources:
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "2.5 Avoiding Stirling's formula, 월리스 적분의 정의와 식 (47)–(49), p.10"
    checked: original
    note: "출처는 0 이상인 n 에서 W_n = ∫_0^{π/2} (sin t)^n dt 로 정의하고, 사인이 [0, π/2] 에서 [0, 1] 의 값을 갖는다는 한 문장으로 (47) '모든 n ≥ 1 에서 W_{n+1} ≤ W_n ≤ W_{n−1}' 을, 부분적분이라는 말 하나로 (48) '모든 n ≥ 2 에서 nW_n = (n − 1)W_{n−2}' 를, (48)에 W_{n−1} 을 곱한다는 말로 (49) '모든 n ≥ 2 에서 nW_nW_{n−1} = W_1W_0 = π/2' 를 적는다. 이 항목은 부분적분의 계산, W_0 과 W_1 의 값, (49)의 귀납을 모두 쓰고, (5)를 n = 1 부터 진술한다(n = 1 이면 W_1W_0 = π/2 그 자체이다). 기호 W_n 과 이름 'Wallis integrals' 는 출처의 것이다. (2)의 코사인 꼴과 (6)의 양수성은 출처의 2.5절에 없는 번호이다(출처 전체에서 검색어 'cos', 'cosin', 'π/2 −' 는 한 건도 나오지 않고, 'positive' 는 W_n 에 쓰이지 않는다)."
  - ref: bshouty-stirling-bounds
    loc: "5 APPENDIX, p.7, 1802.07046 의 텍스트 343–351줄"
    checked: original
    note: "출처는 같은 적분을 I_n = ∫_0^{π/2} sinⁿx dx 로 쓰고, sinⁿx ≤ sinⁿ⁻¹x 이므로 n ≥ 1 에서 I_n < I_{n−1} 이라 적은 뒤, 부분적분으로 I_0 = π/2, I_1 = 1, I_n = ((n − 1)/n) I_{n−2} 를 얻는다고만 적는다. 엄격한 부등식 I_n < I_{n−1} 의 근거로 적힌 것은 등호가 있는 부등식 sinⁿx ≤ sinⁿ⁻¹x 하나이다. 이 항목은 (3)에서 등호가 있는 꼴만 진술하고, 엄격한 부등식은 (6)의 W_n < W_{n−2} 와 W_1 < W_0 만 증명해 싣는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토. 지휘자가 W_n² 의 양쪽 어림(n = 0–3, 7), 중심 이항계수의 월리스 어림(n = 1, 2, 5, 10), w_5 의 π 어림을 다시 계산하고 세 출처에 cos 가 나오지 않음을 확인했다"
updated: 2026-12-17
---

:::statement
코사인과 사인 $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이고, 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. 실수의 거듭제곱 $a^n$($0$ 이상인 정수 $n$, $a^0 = 1$)은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고, 함수 $p_n$은 [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (1)의 것이다. 리만 적분가능, 적분과 적분 변수를 쓴 기호 $\int_a^b (t\text{에 대한 식})\,dt$는 [[riemann-integral]]의 것이고, 연속미분가능은 [[continuously-differentiable]]의 것이다.

$0$ 이상인 정수 $n$에 대하여, 실수 $t$에서의 값이 $(\sin t)^n$인 함수 $\mathbb{R} \to \mathbb{R}$와 $(\cos t)^n$인 함수 $\mathbb{R} \to \mathbb{R}$는 연속미분가능하고 $[0, \pi / 2]$에서 리만 적분가능하다(아래 (1)).

**월리스 적분.** $0$ 이상인 정수 $n$에 대하여
$$
W_n = \int_0^{\pi/2} (\sin t)^n\,dt
$$
로 정하고 $n$번째 **월리스 적분**(Wallis integral)이라 한다. 적분 변수 $t$는 기호 안에서만 쓰는 이름이다. 글자 $W$는 다른 강의에서 다른 뜻(예컨대 호모토피와 기본군 강의의 감는 수 $W(\gamma, a)$)으로도 쓰이므로, 월리스 적분은 늘 $W_n$, $W_{2n+1}$처럼 정수 아래첨자와 함께 쓴다.

다음이 성립한다. 아래에서 $n$은 $0$ 이상인 정수이다.

1. (적분가능과 처음 두 값) 위의 두 함수는 연속미분가능하고 $[0, \pi / 2]$에서 리만 적분가능하다. $W_0 = \pi / 2$이고 $W_1 = 1$이다.
2. (코사인 꼴)
   $$
   \int_0^{\pi/2} (\cos t)^n\,dt = W_n
   $$
   이다. 특히 $n = 0$이면 양쪽이 모두 $\pi / 2$이다.
3. (감소) $0 \le W_{n+1} \le W_n$이다.
4. (점화식) $n \ge 2$이면 $n W_n = (n - 1) W_{n-2}$이다.
5. (곱) $n \ge 1$이면 $n W_n W_{n-1} = \pi / 2$이다.
6. (양수와 엄격한 감소) $0 < W_n$이다. $n \ge 2$이면 $W_n < W_{n-2}$이고, $W_1 < W_0$이다.
:::

:::english
Cosine and sine $\cos$, $\sin$ are those of the entry on cosine and sine, and $\pi$ is that of the entry on the definition of $\pi$. The power $a^n$ of a real number (for an integer $n \ge 0$, with $a^0 = 1$) is that of the entry on powers of a real number, and the function $p_n$ is that of item (1) of the entry on the continuity of power functions. Riemann integrability, the integral and the notation $\int_a^b (\text{expression in } t)\,dt$ with a variable of integration are those of the entry on the Riemann integral, and continuous differentiability is that of the corresponding entry.

For an integer $n \ge 0$, the function $\mathbb{R} \to \mathbb{R}$ whose value at a real number $t$ is $(\sin t)^n$ and the function $\mathbb{R} \to \mathbb{R}$ whose value is $(\cos t)^n$ are continuously differentiable and Riemann integrable on $[0, \pi / 2]$ (see (1) below).

**Wallis integrals.** For an integer $n \ge 0$, define
$$
W_n = \int_0^{\pi/2} (\sin t)^n\,dt ,
$$
and call it the $n$th **Wallis integral**. The variable of integration $t$ is a name used only inside the symbol. Since the letter $W$ is used with other meanings in other courses (for instance, the winding number $W(\gamma, a)$ in the course on homotopy and the fundamental group), Wallis integrals are always written with an integer subscript, as in $W_n$ or $W_{2n+1}$.

The following hold. Below, $n$ is an integer with $n \ge 0$.

1. (Integrability and the first two values) The two functions above are continuously differentiable and Riemann integrable on $[0, \pi / 2]$. We have $W_0 = \pi / 2$ and $W_1 = 1$.
2. (Cosine form)
   $$
   \int_0^{\pi/2} (\cos t)^n\,dt = W_n .
   $$
   In particular, for $n = 0$ both sides equal $\pi / 2$.
3. (Decrease) $0 \le W_{n+1} \le W_n$.
4. (Recurrence) If $n \ge 2$, then $n W_n = (n - 1) W_{n-2}$.
5. (Product) If $n \ge 1$, then $n W_n W_{n-1} = \pi / 2$.
6. (Positivity and strict decrease) $0 < W_n$. If $n \ge 2$, then $W_n < W_{n-2}$; moreover $W_1 < W_0$.
:::

## 직관

$[0, \pi / 2]$에서 $\sin t$는 $0$부터 $1$까지 올라가는 값이므로, 거듭제곱 $(\sin t)^n$은 $n$이 커질수록 $1$보다 작은 곳에서 점점 납작해지고 $t = \pi / 2$ 근처에만 높이가 남습니다. 그래서 넓이 $W_n$은 줄어듭니다((3)). 얼마나 빨리 줄어드는지를 부분적분이 정확히 알려 줍니다. 한 번 부분적분하면 $W_n$이 두 칸 앞의 $W_{n-2}$에 $(n - 1)/n$을 곱한 것이 되고((4)), 이웃한 두 값의 곱 $n W_n W_{n-1}$은 $n$이 바뀌어도 그대로 $\pi / 2$입니다((5)). 이 곱이 일정하다는 사실이 다음 항목들에서 $W_n$의 크기를 잡는 열쇠가 됩니다.

코사인 꼴 (2)는 그림으로 보면 당연합니다. $[0, \pi / 2]$에서 $\cos t$의 그래프는 $\sin t$의 그래프를 $t = \pi / 4$를 축으로 뒤집은 것이므로 넓이가 같습니다. 증명에서는 이 뒤집기를 일차 치환 $t \to \pi/2 - t$로 씁니다.

## 증명

:::idea
적분가능성은 사인과 거듭제곱 함수의 합성으로, (2)는 일차 치환과 $\sin(\pi/2 - t) = \cos t$로, (4)는 $(\sin t)^{n-1}$과 $-\cos t$의 부분적분과 $(\cos t)^2 = 1 - (\sin t)^2$로 보인다. (5)는 (4)로 하는 귀납이고, (6)은 (5)에서 $W_n W_{n-1} \ne 0$이 나오는 것을 쓴다.
:::

:::hint
부분적분의 경계항은 $t = 0$에서 $(\sin 0)^{n-1} = 0$이고 $t = \pi/2$에서 $\cos(\pi/2) = 0$이어서 모두 사라집니다. $n \ge 2$라서 $n - 1 \ge 1$인 것이 왜 필요한지 보십시오.
:::

:::hint
(5)의 귀납 단계에서는 (4)를 $n + 1$에 써서 $(n + 1) W_{n+1} = n W_{n-1}$을 얻고, 양쪽에 $W_n$을 곱합니다.
:::

:::proof
"거듭제곱 (2)"처럼 쓴 것은 [[power-of-a-real-number|실수의 거듭제곱]]의 번호이고, "연속미분 (4)"는 [[continuously-differentiable|연속미분가능한 함수]]의 번호, "순서 성질 (4)"는 [[order-properties-of-reals]]의 번호, "코사인과 사인 (4)"는 [[cosine-and-sine|코사인과 사인]]의 번호, "원주율 (3)"은 [[definition-of-pi|원주율]]의 번호, "옮기기"는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)이다. 아래에서 $0$ 이상인 정수 $k$에 대하여 $u_k$, $v_k : \mathbb{R} \to \mathbb{R}$를 $u_k(t) = (\sin t)^k$, $v_k(t) = (\cos t)^k$로 정한 함수라 하고, 이 증명 안에서만 쓴다. 연속미분 (4)의 거듭제곱 함수 $p_k(x) = x^k$로 쓰면 $u_k = p_k \circ \sin$이고 $v_k = p_k \circ \cos$이다.

**1의 증명.** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\sin$과 $\cos$는 미분가능하고 도함수 $\cos$, $-\sin$이 연속함수이므로 연속미분가능하다. 연속미분 (4)에 의해 $p_k$는 연속미분가능하고, 연속미분 (5)를 $I_1 = I_2 = \mathbb{R}$에 쓰면 $u_k$와 $v_k$는 연속미분가능하며
$$
\begin{aligned}
u_k'(t) &= p_k'(\sin t)\cos t
\end{aligned}
$$
이다. 연속미분 (1)에 의해 $u_k$와 $v_k$는 $[0, \pi / 2]$에서 리만 적분가능하다. 거듭제곱의 정의에 의해 $u_0(t) = 1$이므로 [[riemann-integral]]의 (5)에 의해 $W_0 = 1 \cdot (\pi / 2 - 0) = \pi / 2$이다. 거듭제곱 (1)에 의해 $u_1 = \sin$이다. $F = -\cos$로 두면 연속미분 (3)에 의해 $F$는 연속미분가능하고 $F' = \sin$이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)를 $I = \mathbb{R}$, $\alpha = 0$, $\beta = \pi / 2$에 쓰고, $0 < \pi/2$이므로 [[oriented-integral|방향 있는 적분]]의 정의에 의해 그 값이 리만 적분이라는 것을 쓰면
$$
\begin{aligned}
W_1 &= F(\pi / 2) - F(0) \\
&= -\cos(\pi / 2) + \cos 0 = 1
\end{aligned}
$$
이다. 여기서 $\cos(\pi/2) = 0$은 원주율 (1)이고 $\cos 0 = 1$은 코사인과 사인 (2)이다.

**2의 증명.** [[change-of-variables|치환적분]]의 (3)을 $I = \mathbb{R}$, $f = u_n$, $m = -1$, $k = \pi / 2$, $[a, b] = [0, \pi / 2]$에 쓰면
$$
\begin{aligned}
&\int_0^{\pi/2} (-1)\, u_n(-x + \pi / 2)\,dx \\
&\quad = \int_{\pi/2}^{0} u_n
\end{aligned}
$$
이다. 오른쪽은 방향 있는 적분이고 [[oriented-integral|방향 있는 적분]]의 (1)에 의해 $-\int_0^{\pi/2} u_n = -W_n$이다. 왼쪽의 피적분함수에서, 옮기기의 둘째 식을 $-x$에 쓰고 코사인과 사인 (3)을 쓰면 $\sin(-x + \pi/2) = \cos(-x) = \cos x$이므로 $u_n(-x + \pi / 2) = v_n(x)$이다. 따라서 왼쪽은 $(-1)v_n$의 적분이고, [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $-\int_0^{\pi/2} v_n$이다. 두 쪽에 $-1$을 곱하면 (2)를 얻는다.

**3의 증명.** $0 \le t \le \pi / 2$라 하자. $t = 0$이면 코사인과 사인 (2)에 의해 $\sin t = 0$이고, $0 < t$이면 원주율 (3)의 (i)에 의해 $0 < \sin t$이므로 $0 \le \sin t$이다. 코사인과 사인 (4)에 의해 $\sin t \le 1$이다. 거듭제곱 (6)의 (i)에 의해 $0 \le (\sin t)^n$이고, 거듭제곱 (1)과 순서 성질 (4)의 (iii)(곱하는 수 $(\sin t)^n \ge 0$, $\sin t \le 1$)에 의해
$$
\begin{aligned}
(\sin t)^{n+1} &= (\sin t)^n \sin t \\
&\le (\sin t)^n
\end{aligned}
$$
이다. 또 순서 성질 (4)의 (iv)에 의해 $0 \le (\sin t)^{n+1}$이다. [[monotonicity-of-the-integral|적분의 단조성]]의 (4)와 (3)을 $u_{n+1}$, $u_n$의 $[0, \pi/2]$로의 제한에 쓰면 $0 \le W_{n+1} \le W_n$이다.

**4의 증명.** $n \ge 2$라 하자. $[0, \pi / 2]$ 위의 함수 $F$, $G$를 $F(t) = (\sin t)^{n-1}$, $G(t) = -\cos t$로 정한다. 1의 증명과 연속미분 (2), (3)에 의해 $F$, $G$는 연속미분가능하다. $n - 1 \ge 1$이므로 연속미분 (4)에 의해 $p_{n-1}' = (n - 1)p_{n-2}$이고, 1의 증명의 식에서 $F'(t) = (n - 1)(\sin t)^{n-2}\cos t$이며, $G'(t) = \sin t$이다. 따라서 거듭제곱 (1)에 의해
$$
\begin{aligned}
F(t)\,G'(t) &= (\sin t)^{n-1}\sin t \\
&= (\sin t)^n
\end{aligned}
$$
이고, 코사인과 사인 (4)의 $(\cos t)^2 = 1 - (\sin t)^2$와 거듭제곱 (2)의 (i)($(\sin t)^{n-2}(\sin t)^2 = (\sin t)^n$)에 의해
$$
\begin{aligned}
&F'(t)\,G(t) \\
&\quad = -(n - 1)(\sin t)^{n-2}(\cos t)^2 \\
&\quad = -(n - 1)\bigl((\sin t)^{n-2} - (\sin t)^n\bigr)
\end{aligned}
$$
이다. 경계값은, 원주율 (3)의 (ii)와 원주율 (1), 거듭제곱 (2)의 (iv)에 의해 $F(\pi / 2)\,G(\pi / 2) = 1^{n-1} \cdot (-0) = 0$이고, 코사인과 사인 (2)와 거듭제곱 (2)의 (iv)($n - 1 \ge 1$)에 의해 $F(0)\,G(0) = 0^{n-1} \cdot (-1) = 0$이다. [[integration-by-parts|부분적분]]의 (1)과 적분의 선형성의 (4)에 의해
$$
\begin{aligned}
W_n &= \int_0^{\pi/2} F G' \\
&= 0 - 0 - \int_0^{\pi/2} F' G \\
&= (n - 1)(W_{n-2} - W_n)
\end{aligned}
$$
이다. 양쪽에 $(n - 1)W_n$을 더하면 $n W_n = (n - 1) W_{n-2}$이다.

**5의 증명.** $n$에 대한 귀납법으로 보인다. $n = 1$이면 (1)에 의해 $1 \cdot W_1 W_0 = \pi / 2$이다. $n \ge 1$에서 $n W_n W_{n-1} = \pi / 2$라 하자. $n + 1 \ge 2$이므로 (4)에 의해 $(n + 1) W_{n+1} = n W_{n-1}$이고, 양쪽에 $W_n$을 곱하면
$$
\begin{aligned}
(n + 1) W_{n+1} W_n &= n W_{n-1} W_n \\
&= \pi / 2
\end{aligned}
$$
이다.

**6의 증명.** [[definition-of-pi|원주율]]의 (4)에 의해 $0 < 2 < \pi$이므로 $W_0 = \pi / 2 > 0$이다. $n \ge 1$이라 하자. (5)에 의해 $W_n W_{n-1} = \pi/(2n) \ne 0$이므로 $W_n \ne 0$이고, (3)에 의해 $0 \le W_n$이므로 $0 < W_n$이다. $n \ge 2$이면 (4)에 의해 $W_n = \frac{n-1}{n} W_{n-2}$이고, $\frac{n-1}{n} < 1$이며 $0 < W_{n-2}$이므로 순서 성질 (4)의 (i)에 의해 $W_n < W_{n-2}$이다. 끝으로 $2 < \pi$이므로 $W_1 = 1 < \pi / 2 = W_0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[W_2 와 W_3 의 값]
(4)를 $n = 2$에 쓰면 $2W_2 = W_0 = \pi/2$이므로 $W_2 = \pi / 4$이고, $n = 3$에 쓰면 $3W_3 = 2W_1 = 2$이므로 $W_3 = 2/3$입니다. (5)를 $n = 3$에서 확인하면 $3 \cdot (2/3) \cdot (\pi/4) = \pi/2$입니다. 또 (2)에 의해 $\int_0^{\pi/2} (\cos t)^2\,dt = W_2 = \pi/4$이고, [[cosine-and-sine|코사인과 사인]]의 (4)와 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 두 적분의 합은 $\int_0^{\pi/2} 1\,dt = W_0 = \pi/2$이므로 두 값이 서로 맞습니다.
:::

:::counterexample[구간을 0 부터 π 로 넓힌 적분]
(2)의 코사인 꼴은 적분 구간 $[0, \pi/2]$ 위의 진술입니다. 구간을 $[0, \pi]$로 넓히면 $n = 1$에서 $\int_0^{\pi} \sin t\,dt = -\cos\pi + \cos 0 = 2$이지만 $\int_0^{\pi} \cos t\,dt = \sin\pi - \sin 0 = 0$입니다([[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)와 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)). 넓힌 구간에서 두 적분이 같은지는 $n$에 따라 다르고, (2)는 그것을 말하지 않습니다.
:::

## 확인 질문

:::check[W_n 의 점화식 (4)를 n = 1 에 쓸 수 없는 까닭은 무엇인가?]
$n = 1$이면 $W_{n-2} = W_{-1}$인데, 월리스 적분은 $0$ 이상인 첨자에서만 정의됩니다. 증명에서도 $F(0)\,G(0) = 0^{n-1}\cdot(-1)$이 $0$이려면 $n - 1 \ge 1$이어야 하고([[power-of-a-real-number|실수의 거듭제곱]]의 정의에 의해 $0^0 = 1$입니다), $p_{n-1}' = (n - 1)p_{n-2}$도 $n - 1 \ge 1$에서만 [[continuously-differentiable|연속미분가능한 함수]]의 (4)가 줍니다.
:::

:::check[모든 n 에서 W_n 이 1 보다 작은가?]
아닙니다. $W_0 = \pi/2$이고 [[definition-of-pi|원주율]]의 (4)에 의해 $\pi/2 > 1$입니다. $W_1 = 1$이므로 $n = 1$에서도 $1$보다 작지 않습니다. $n \ge 2$이면 (3)을 되풀이해 $W_n \le W_2$이고, (4)에서 $W_2 = W_0/2 = \pi/4$이며 원주율 (4)의 $\pi < 4$에 의해 $\pi/4 < 1$이므로 $W_n < 1$입니다.
:::
