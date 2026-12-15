---
title: 베르트랑 증명의 주 부등식
title_en: The Main Inequality in the Proof of Bertrand's Postulate
aliases: [베르트랑 공준의 주 부등식, 512 이상에서의 부등식, main inequality for Bertrand's postulate, Bertrand main inequality]
kind: lemma
field: number-theory
msc: ["11N05", "26A06"]
level: undergrad
summary: x ≥ 512 인 실수 x 에서 ln x + √(2x)·ln(2x) + (2x/3)·ln 4 < x·ln 4 이고, 정수 n ≥ 512 에서 √(2n) 과 2n/3 을 바닥으로 바꾼 부등식도 성립한다. t = √(2x) 로 바꾼 함수의 도함수가 t ≥ 32 에서 음수라는 것과 t = 32 에서의 값으로 증명한다.
requires: [prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, square-root-exists, interval, real-valued-function, derivative, derivative-rules, derivative-of-power, derivative-and-monotonicity, natural-logarithm, laws-of-logarithm, floor-function]
proof: full
sources:
  - ref: mathlib4-prime-estimates
    loc: Mathlib/NumberTheory/Bertrand.lean 의 Bertrand.real_main_inequality (Bertrand.lean:53–117), bertrand_main_inequality (Bertrand.lean:127–139)
    checked: original
    note: "출처의 real_main_inequality 는 512 ≤ x 인 실수 x 에서 x·(2x)^{√(2x)}·4^{2x/3} ≤ 4^x 를 진술하고(Bertrand.lean:56–57), 증명은 f(x) = log x + √(2x)·log(2x) − (log 4/3)·x 가 x > 0.5 에서 오목함수이고 f(18) ≥ 0, f(512) ≤ 0 이라는 것으로 한다(58–117). 그 독스트링은 이 부등식이 464 ≤ x 에서도 성립한다고 적는다(53–54). bertrand_main_inequality 는 512 ≤ n 인 자연수에서 n·(2n)^{⌊√(2n)⌋}·4^{⌊2n/3⌋} ≤ 4ⁿ 을 진술하고(129–130), 실수 꼴에서 끌어낸다(131–139). 이 항목의 (1), (2)는 이 둘의 양변에 로그를 취한 꼴이고, 등호를 뺀 부등식이다. 증명은 오목성을 쓰지 않는다. 출처의 f 에 t = √(2x) 를 넣은 함수 F(t) = f(t²/2) 의 도함수가 t ≥ 32 에서 음수라는 것을 이계도함수의 부호와 F′(32) < 0 으로 보이고, F(32) = f(512) = −(37/3) ln 2 를 계산한다. 이 계산에 쓰는 ln 2 의 어림은 1/2 < ln 2 하나이다. 확인 질문 '$n = 512$에서 (2)의 두 바닥은?'의 √1024 = 32 는 출처가 f(512) ≤ 0 을 보일 때 쓰는 √(2·512) = 32 와 같은 계산이다(106–107)."
  - ref: paker-erdos-bertrand
    loc: 2.4절 Erdős' proof part four 의 Lemma 2.7 과 그 증명 (pp.9–10)
    checked: original
    note: "출처의 Lemma 2.7 은 n ≥ 4000 에서 2^{2n} ≥ 2n·(2n)^{√(2n)}·4^{2n/3} 이라 진술하고, 증명은 두 변의 비의 극한이 ∞ 라는 것을 로피탈 정리로 보인 뒤 '충분히 큰 n' 에서 성립한다고 하고 4000 이 충분히 크다고 맺는다(pp.9–10). 출처는 문턱 4000 을 계산으로 확인하지 않는다. 이 항목은 문턱 512 와 n·C(2n, n) 꼴(곱하는 수가 2n 이 아니라 n)의 부등식을 쓴다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(주 부등식의 문턱을 다시 계산, F(32) 와 소수 목록 확인). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$\ln$과 $\mathbb{R}_{>0}$은 [[natural-logarithm|자연로그]]의 것이고, 제곱근 $\sqrt{x}$는 [[square-root-exists|제곱근의 존재]]의 것이며, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. (K7)에 의해 정수는 실수이다.

다음이 성립한다.

1. (실수 꼴) $512 \le x$인 실수 $x$에 대하여
   $$
   \begin{aligned}
   &\ln x + \sqrt{2x}\,\ln(2x) + \frac{2x}{3} \ln 4 \\
   &\quad < x \ln 4
   \end{aligned}
   $$
   이다.
2. (정수 꼴) $512 \le n$인 정수 $n$에 대하여
   $$
   \begin{aligned}
   &\ln n + \bigl\lfloor \sqrt{2n} \bigr\rfloor \ln(2n) \\
   &\quad + \left\lfloor \frac{2n}{3} \right\rfloor \ln 4 < n \ln 4
   \end{aligned}
   $$
   이다.
:::

:::english
$\ln$ and $\mathbb{R}_{>0}$ are as in the entry on the natural logarithm, the square root $\sqrt{x}$ is as in the entry on the existence of square roots, and the floor $\lfloor x \rfloor$ is as in the entry on the floor function. By (K7) integers are real numbers.

The following hold.

1. (Real form) For every real number $x$ with $512 \le x$,
   $$
   \begin{aligned}
   &\ln x + \sqrt{2x}\,\ln(2x) + \frac{2x}{3} \ln 4 \\
   &\quad < x \ln 4.
   \end{aligned}
   $$
2. (Integer form) For every integer $n$ with $512 \le n$,
   $$
   \begin{aligned}
   &\ln n + \bigl\lfloor \sqrt{2n} \bigr\rfloor \ln(2n) \\
   &\quad + \left\lfloor \frac{2n}{3} \right\rfloor \ln 4 < n \ln 4.
   \end{aligned}
   $$
:::

## 직관

양변에서 $\exp$를 취하면 (1)은 $x \cdot (2x)^{\sqrt{2x}} \cdot 4^{2x/3} < 4^x$입니다. 오른쪽은 $x$의 지수함수이고, 왼쪽은 그중 $4^{2x/3}$만 지수함수이며 나머지 $x \cdot (2x)^{\sqrt{2x}}$는 로그를 취하면 $\sqrt{2x}\,\ln(2x)$ 정도로만 자랍니다. 그래서 $x$가 크면 오른쪽이 이기고, 문제는 어디서부터 이긴다고 장담할 수 있느냐입니다. 달리기에 비유하면, 결승선 쪽으로 가며 앞서기 시작한 주자가 $512$라는 지점에서 이미 앞서 있고(두 변의 차가 $x = 512$에서 음수라는 계산) 그 지점부터는 상대보다 늘 빨리 달린다(차를 미분한 값이 음수라는 계산)는 것을 확인하는 셈입니다. 비유가 맞지 않는 곳은 $512$가 처음 앞서는 지점이 아니라는 것입니다. 실수 꼴은 $x = 464$에서도 이미 성립합니다.

$t = \sqrt{2x}$로 바꾸면 두 변의 차는 $2 \ln t + 2t \ln t - \ln 2 - \frac{\ln 2}{3} t^2$이 되어 제곱근이 사라집니다. $512 = 2^9$, $2 \cdot 512 = 32^2$이므로 $t = 32$에서의 값은 $\ln 2$의 유리수배 $-\frac{37}{3} \ln 2$로 깨끗하게 나옵니다. 정수 꼴 (2)는 바닥이 원래 수보다 크지 않다는 것만으로 (1)에서 나옵니다.

## 증명

:::idea
$t = \sqrt{2x}$로 바꾼 함수 $F(t) = 2 \ln t + 2t \ln t - \ln 2 - \frac{\ln 2}{3} t^2$을 보면 (1)은 $t \ge 32$에서 $F(t) < 0$이라는 것이다. $F(32) = -\frac{37}{3} \ln 2 < 0$이고, $F'$의 도함수가 $t \ge 32$에서 음수라 $F'(t) \le F'(32) < 0$이므로 $F$는 $t \ge 32$에서 감소한다.
:::

:::hint
$\ln(2x)$와 $\ln x$를 $t$로 쓰면 $\ln(t^2) = 2 \ln t$와 $\ln(t^2/2) = 2 \ln t - \ln 2$입니다. $x \ln 4 - \frac{2x}{3} \ln 4$도 $t$로 써 보세요.
:::

:::hint
$F$가 줄어든다는 것을 보이려면 $F'(t) < 0$이 필요한데, $F'(t)$에는 $2 \ln t$가 들어 있어 커집니다. $F'$를 한 번 더 미분해 $F'$ 자신이 줄어든다는 것을 보이고, $F'(32)$의 부호를 $\ln 2 > \frac{1}{2}$로 정하세요.
:::

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용하고, 정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)로 다루며, 순서의 (10)에 의해 정수의 부등식은 실수의 부등식으로 읽어도 같다. $t^2$는 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고 $t^2 = tt$이다. [[natural-logarithm|자연로그]]의 (6)에 의해 $\tfrac{1}{2} < \ln 2$이고 $0 < \ln 2$이다. [[laws-of-logarithm|로그의 법칙]]의 (3)에 의해 $\ln 4 = \ln(2^2) = 2 \ln 2$이고 $\ln 32 = \ln(2^5) = 5 \ln 2$이다.

**함수 $F$와 그 도함수.** 구간 $\mathbb{R}_{>0}$ 위의 함수 $F$를
$$
\begin{aligned}
F(t) &= 2 \ln t + 2t \ln t \\
&\quad - \ln 2 - \frac{\ln 2}{3} t^2
\end{aligned}
$$
로 정한다. 자연로그의 (2)에 의해 $\ln$은 미분가능하고 $\ln'(t) = t^{-1}$이다. [[derivative|미분계수]]의 (1)에 의해 항등함수 $t$는 미분계수가 $1$이고 상수함수는 미분계수가 $0$이며, [[derivative-of-power|거듭제곱 함수의 미분]]의 (1), (2)에 의해 $t^2$으로 정한 함수는 $\mathbb{R}_{>0}$ 위에서 미분가능하고 미분계수가 $2t$이다. 따라서 [[derivative-rules|미분법]]의 (6)(상수배, 합, 차, 곱)에 의해 $F$는 미분가능한 함수이고, $t \cdot t^{-1} = 1$이므로
$$
\begin{aligned}
F'(t) &= 2t^{-1} + 2\bigl(t \cdot t^{-1} + \ln t\bigr) \\
&\quad - \frac{\ln 2}{3} \cdot 2t \\
&= 2t^{-1} + 2 + 2 \ln t - \frac{2 \ln 2}{3} t
\end{aligned}
$$
이다. 이 도함수를 $G = F' : \mathbb{R}_{>0} \to \mathbb{R}$라 하자. $\mathbb{R}_{>0}$의 모든 원소에서 항등함수의 값은 $0$이 아니므로, 미분법의 (5)를 항등함수에 쓰면 $t^{-1}$로 정한 함수는 미분가능하고 미분계수가 $-1 \cdot (t^2)^{-1}$이다. 다시 미분법의 (6)에 의해 $G$는 미분가능하고
$$
\begin{aligned}
G'(t) &= -2(t^2)^{-1} + 2t^{-1} \\
&\quad - \frac{2 \ln 2}{3}
\end{aligned}
$$
이다.

**$t \ge 32$에서 $G' < 0$.** $J = \{t \in \mathbb{R} : 32 \le t\}$로 두면 [[interval|구간]]의 (2)에 의해 $J$는 구간이고 $J \subseteq \mathbb{R}_{>0}$이다. $t \in J$라 하자. $0 < t$이므로 $0 < t^2$이고 $0 < (t^2)^{-1}$이어서 $-2(t^2)^{-1} < 0$이다(순서의 (5)의 (i), (6)의 (i), (3)의 (ii)). $0 < 32 \le t$이므로 $t^{-1} \le 32^{-1}$이고(순서의 (6)의 (ii), $t = 32$이면 같다), $2t^{-1} \le \frac{1}{16}$이다. $\frac{1}{2} < \ln 2$이므로 $\frac{1}{3} < \frac{2 \ln 2}{3}$이다(순서의 (4)의 (i)). 이 셋을 더하면(순서의 (2)의 (iii), (iv))
$$
G'(t) < 0 + \frac{1}{16} - \frac{1}{3} = -\frac{13}{48} < 0
$$
이다. 미분계수의 (2)에 의해 제한 $G|_J$는 미분가능하고 $(G|_J)'(t) = G'(t) < 0$이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $G|_J$는 순감소이다. 따라서 $t \in J$이면 $G(t) \le G(32)$이다($t = 32$이면 같다).

**$G(32) < 0$과 $F$의 감소.** $\ln 32 = 5 \ln 2$이므로
$$
\begin{aligned}
G(32) &= \frac{2}{32} + 2 + 10 \ln 2 - \frac{64}{3} \ln 2 \\
&= \frac{33}{16} - \frac{34}{3} \ln 2
\end{aligned}
$$
이고, $\frac{1}{2} < \ln 2$에서 $\frac{17}{3} < \frac{34}{3} \ln 2$이므로 $G(32) < \frac{33}{16} - \frac{17}{3} = -\frac{173}{48} < 0$이다. 따라서 모든 $t \in J$에서 $F'(t) = G(t) \le G(32) < 0$이다. 미분계수의 (2)와 도함수와 증가·감소의 (4)에 의해 $F|_J$는 순감소이고, $t \in J$이면 $F(t) \le F(32)$이다. 그런데 $2 \ln 32 = 10 \ln 2$, $2 \cdot 32 \cdot \ln 32 = 320 \ln 2$, $32^2 = 1024$이므로
$$
\begin{aligned}
F(32) &= \Bigl(10 + 320 - 1 - \frac{1024}{3}\Bigr) \\
&\quad \cdot \ln 2 = -\frac{37}{3} \ln 2 < 0
\end{aligned}
$$
이다. 곧 모든 $t \in J$에서 $F(t) < 0$이다.

**(1)** $512 \le x$라 하고 $t = \sqrt{2x}$로 두자. $0 \le 2x$이므로 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $0 \le t$이고 $tt = 2x$이다. $32 \cdot 32 = 1024 \le 2x = tt$이고 $0 \le 32$이므로 순서의 (7)의 (iii)에 의해 $32 \le t$, 곧 $t \in J$이다. $x = t^2 \cdot 2^{-1}$, $2x = t^2$이므로 로그의 법칙의 (2), (3)에 의해
$$
\begin{aligned}
\ln x &= 2 \ln t - \ln 2, \\
\ln(2x) &= 2 \ln t
\end{aligned}
$$
이고, $\sqrt{2x}\,\ln(2x) = 2t \ln t$이다. 또 $\ln 4 = 2 \ln 2$이므로
$$
x \ln 4 - \frac{2x}{3} \ln 4 = \frac{x}{3} \cdot 2 \ln 2 = \frac{\ln 2}{3} t^2
$$
이다. 따라서
$$
\begin{aligned}
&\ln x + \sqrt{2x}\,\ln(2x) \\
&\quad + \frac{2x}{3} \ln 4 - x \ln 4 \\
&\quad = 2 \ln t - \ln 2 + 2t \ln t - \frac{\ln 2}{3} t^2 \\
&\quad = F(t) < 0
\end{aligned}
$$
이고, 순서의 (3)의 (i)에 의해 (1)이 성립한다.

**(2)** $512 \le n$인 정수 $n$에 대하여 $s = \lfloor \sqrt{2n} \rfloor$, $u = \lfloor 2n/3 \rfloor$로 두자. [[floor-function|바닥 함수]]의 (1)에 의해 $s \le \sqrt{2n}$이고 $u \le \frac{2n}{3}$이다. $1 < 2n$이고 $1 < 4$이므로 자연로그의 (1), (3)에 의해 $0 < \ln(2n)$이고 $0 < \ln 4$이다. 순서의 (4)의 (iii)에 의해 $s \ln(2n) \le \sqrt{2n}\,\ln(2n)$이고 $u \ln 4 \le \frac{2n}{3} \ln 4$이다. 이 둘과 (1)을 $x = n$에 쓴 것을 합치면(순서의 (2)의 (iii)과 (1)의 (v))
$$
\begin{aligned}
&\ln n + s \ln(2n) + u \ln 4 \\
&\quad \le \ln n + \sqrt{2n}\,\ln(2n) + \frac{2n}{3} \ln 4 \\
&\quad < n \ln 4
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[n = 1000 에서 정수 꼴]
$n = 1000$이면 $44^2 = 1936 \le 2000 < 2025 = 45^2$이므로 $\lfloor \sqrt{2000} \rfloor = 44$이고, $3 \cdot 666 = 1998 \le 2000 < 2001$이므로 $\lfloor 2000/3 \rfloor = 666$입니다. (2)의 왼쪽은 $\ln 1000 + 44 \ln 2000 + 666 \ln 4 \approx 6.908 + 334.440 + 923.272 = 1264.620$이고 오른쪽은 $1000 \ln 4 \approx 1386.294$여서 차가 약 $121.7$입니다. $n$이 커질수록 오른쪽의 $n \ln 4$와 왼쪽의 $u \ln 4$의 차 약 $\frac{n}{3} \ln 4$가 왼쪽의 나머지 두 항보다 훨씬 빨리 자랍니다.
:::

:::counterexample[n = 450 에서 정수 꼴]
(2)는 $512$보다 조금 작은 $n$에서 성립하지 않을 수 있습니다. $n = 450$이면 $2n = 900 = 30^2$이어서 $\lfloor \sqrt{900} \rfloor = 30$이고 $\lfloor 900/3 \rfloor = 300$입니다. 왼쪽은 $\ln 450 + 30 \ln 900 + 300 \ln 4 \approx 6.109 + 204.072 + 415.888 = 626.069$이고 오른쪽은 $450 \ln 4 \approx 623.832$여서 왼쪽이 큽니다. 바로 앞의 $n = 449$에서는 $\lfloor \sqrt{898} \rfloor = 29$로 한 칸 작아서 왼쪽이 약 $617.814$, 오른쪽이 약 $622.446$이므로 성립합니다. $n = 450$에서 바닥이 $30$으로 뛰면서 다시 깨지므로, 정수 꼴은 한 번 성립한 뒤로 늘 성립하는 것이 아닙니다.
:::

:::counterexample[x = 400 에서 실수 꼴]
$x = 400$이면 $\sqrt{800} \approx 28.284$이고, (1)의 왼쪽은 $\ln 400 + \sqrt{800}\,\ln 800 + \frac{800}{3} \ln 4 \approx 5.991 + 189.069 + 369.678 = 564.739$, 오른쪽은 $400 \ln 4 \approx 554.518$이어서 왼쪽이 큽니다. 증명에서 $F(t) < 0$을 보인 범위는 $t \ge 32$뿐이고, $x = 400$은 $t = \sqrt{800} < 32$에 해당합니다.
:::

## 확인 질문

:::check[$x = 2048$에서 (1)의 두 변의 차를 $\ln 2$로 나타내면?]
$2048 = 2^{11}$이고 $2x = 4096 = 64^2 = 2^{12}$입니다. $\ln 2048 = 11 \ln 2$, $\sqrt{4096}\,\ln 4096 = 64 \cdot 12 \ln 2 = 768 \ln 2$, $\frac{4096}{3} \ln 4 = \frac{8192}{3} \ln 2$이고 오른쪽은 $2048 \ln 4 = 4096 \ln 2$입니다. 왼쪽에서 오른쪽을 빼면 $\bigl(11 + 768 + \frac{8192}{3} - 4096\bigr) \ln 2 = -\frac{1759}{3} \ln 2$입니다. $t = 64$에서 $F(64)$를 계산해도 같은 수가 나옵니다.
:::

:::check[$n = 512$에서 (2)의 두 바닥은?]
$\lfloor \sqrt{1024} \rfloor = 32$이고, $3 \cdot 341 = 1023 \le 1024 < 1026$이므로 $\lfloor 1024/3 \rfloor = 341$입니다.
:::
