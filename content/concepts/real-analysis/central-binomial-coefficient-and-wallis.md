---
title: 중심 이항계수의 월리스 어림
title_en: Wallis Bounds for the Central Binomial Coefficient
aliases: [중심 이항계수의 어림, 가운데 확률의 어림, central binomial coefficient bounds]
kind: theorem
field: real-analysis
msc: ["05A10", "41A60"]
level: undergrad
summary: 자연수 n 에서 1/√(1 + 1/(2n)) ≤ √(nπ) C(2n, n)/4^n ≤ 1 이고 오른쪽은 등호 없이 성립한다. 곧 4^n/√(π(n + 1/2)) ≤ C(2n, n) ≤ 4^n/√(nπ) 이다. 홀수 2n + 1 의 가운데 항에도 같은 꼴의 어림이 있고, √(nπ) C(2n, n)/4^n 은 1 로, 4^n (n!)^2/(√n (2n)!) 은 √π 로 수렴한다. C(2n, n)/4^n 은 이항분포 b_(2n, 1/2) 의 가운데 값이다.
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, binomial-coefficient, factorial-from-zero, sequence, basic-limits, limit-of-sum-and-product, squeeze-lemma, limit-of-absolute-value-and-square-root, binomial-distribution, definition-of-pi, trigonometric-values-and-pi-estimates, wallis-integrals, values-of-wallis-integrals, limit-of-wallis-integrals]
proof: full
sources:
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "2.5 Avoiding Stirling's formula, 식 (53)–(57), p.11"
    checked: original
    note: "출처는 동전을 2n 번 던져 앞면이 n 번 나올 확률 P(S_{2n} = n) 으로 (54) W_{2n}/W_{2n+1} = (n + 1/2)πP(S_{2n} = n)² 을 적고, (47)과 (48)에서 (55) 1 ≤ W_{2n}/W_{2n+1} ≤ W_{2n−1}/W_{2n+1} = 1 + 1/(2n) 을 얻어, '모든 n ≥ 1 에서' (56) 1/√(1 + 1/(2n)) ≤ √(nπ)P(S_{2n} = n) ≤ 1 이라 적는다. 홀수에는 P(S_{2n+1} = n) = ((2n + 1)/(2n + 2))P(S_{2n} = n) 과 (57) (1 + 1/(2n))^{−3/2} ≤ √(nπ)P(S_{2n+1} = n) ≤ 1 을 적는다. 이 항목의 (1), (2)는 P(S_{2n} = n) 자리에 C(2n, n)/4ⁿ, P(S_{2n+1} = n) 자리에 C(2n + 1, n)/2^{2n+1} 을 쓴 같은 부등식이다((4)가 둘이 같은 수임을 진술한다). 위 끝의 재료는 (55)의 W_{2n−1} 대신 W_{2n+2} 를 쓴 비의 어림(limit-of-wallis-integrals 의 (2))이어서, 위 끝 1 을 등호 없이 얻는다. 출처가 '(56)에서 극한 (35)가 곧 나온다'고만 적은 부분은 (3)에서 조임 정리로 쓴다."
  - ref: bshouty-stirling-bounds
    loc: "5 APPENDIX, p.7, 1802.07046 의 텍스트 356–358줄"
    checked: original
    note: "출처의 부등식 √(πn) < 2^{2n}(n!)²/(2n)! < √(π(n + 1/2)) 는 (n!)²C(2n, n) = (2n)! 로 바꾸면 이 항목의 (1)의 둘째 꼴과 같은 내용이다. 출처는 두 부등호를 모두 엄격하게 적고 그 근거로 I_{2n−1} > I_{2n} > I_{2n+1} 을 드는데, 같은 부록에서 I_n < I_{n−1} 의 근거로 적힌 것은 등호가 있는 부등식 sinⁿx ≤ sinⁿ⁻¹x 이다(텍스트 347줄). 이 항목은 출처의 왼쪽 부등식(√(πn) 쪽)을 (1)의 첫째 꼴에서 엄격하게 진술하고, 오른쪽(√(π(n + 1/2)) 쪽)은 등호가 있는 꼴로 둔다."
  - ref: smolik-elementary-stirling
    loc: "Lemma 4, p.2, 2310.04872 의 텍스트 107–125줄"
    checked: original
    note: "출처의 Lemma 4 는 lim 4ⁿ(n!)²/(√n (2n)!) = √π 이고, 월리스 곱에서 제곱근을 취해 얻는다. 이 항목의 (3)의 마지막 극한과 같은 진술이며, 이 항목은 (1)의 부등식과 조임 정리로 얻는다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "3.1 Permutations, 3.1절 끝의 역사 문단, p.88 (prob.txt 4477–4498줄); 3.2 Combinations, Figure 3.3 Pascal's triangle, p.94 (4800–4803줄)과 연습문제 14, p.115; 9.1 Bernoulli Trials, Theorem 9.1 뒤의 x = 0 인 경우, p.328–329 (16603–16626줄); 11.5 Mean First Passage Time for Ergodic Chains, Ehrenfest Model, p.461–462 (23247–23310줄); 12.1 Random Walks in Euclidean Space, Theorem 12.1, p.473 (23822–23827줄), p.478, 연습문제 4, p.482 (24344–24348줄), 연습문제 13, p.486; 12.3 Arc Sine Laws, p.493 (24978–24982줄)"
    checked: original
    note: "3.2절 연습문제 14(p.115)는 공정한 동전을 2n 번 던져 앞면이 정확히 n 번 나올 확률 b(2n, .5, n) 이 스털링 공식으로 1/√(πn) 에 점근함을 보이고 n = 10 부터 25 까지 정확한 값과 비교하게 한다. 이 확률은 (4)의 b_{2n,1/2}(n) 이고, (1)은 같은 비교를 스털링 공식 없이 부등식으로 준다. 12.1절 p.478 본문은 평면 위의 걷기에서 원점으로 돌아올 확률 u^{(2)}_{2n} = C(2n, n)²/4^{2n} 을 다루며, 스털링 공식으로 C(2n, n) ∼ 2^{2n}/√(πn) 을 쉽게 보일 수 있다고 연습문제 13(p.486)으로 미룬 뒤 u^{(2)}_{2n} ∼ 1/(πn) 을 얻는다. 연습문제 13 은 그 점근을 증명하게 한다. 이 항목의 (3)의 첫째 극한이 같은 사실이다. 12.1절 Theorem 12.1(p.473)은 직선 위의 걷기가 시각 2m 에 원점에 있을 확률을 u_{2m} = C(2m, m)2^{−2m} 이라 적고, 연습문제 4(p.482)는 스털링 공식으로 u_{2m} ∼ 1/√(πm) 을 보이게 하며, 12.3절(p.493)은 이 점근을 다시 불러 쓴다. 이 수가 이 항목의 C(2n, n)/4ⁿ 이고 그 점근이 (3)이다. 3.1절 끝의 역사 문단(p.88)은 이항분포의 가운데 항과 전체 합의 비가 2/√(nc)(c 는 지름이 1 인 원의 둘레)라는 드무아브르의 글을 옮긴다. 이것도 (3)과 같은 사실이다. 9.1절(p.328–329)은 Theorem 9.1 의 x = 0 인 경우로 √(npq) b(n, p, np) → 1/√(2π) 를 스털링 공식으로 보인다. p = 1/2 이고 시행 횟수가 2n 이면 이것은 √(n/2)·C(2n, n)/4ⁿ → 1/√(2π) 이고 (3)과 같은 사실이다. 11.5절의 Ehrenfest 모형(p.461–462)은 공 2n 개의 정상분포의 가운데 항이 대략 1/√(πn) 이라 적는다. 이 가운데 항은 C(2n, n)/4ⁿ 이다. 예시 '동전 열 번에서 다섯 번' 의 C(10, 5) = 252 는 3.2절 Figure 3.3 의 파스칼 삼각형(p.94)의 n = 10 인 줄에 있다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토. 지휘자가 W_n² 의 양쪽 어림(n = 0–3, 7), 중심 이항계수의 월리스 어림(n = 1, 2, 5, 10), w_5 의 π 어림을 다시 계산하고 세 출처에 cos 가 나오지 않음을 확인했다"
updated: 2026-12-17
---

:::statement
이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고, $0$ 이상인 정수의 계승 $n!$은 [[factorial-from-zero|0부터의 계승]]의 것이다. 실수의 거듭제곱 $4^n$, $2^{2n+1}$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고, 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이며, 수열과 그 극한은 [[sequence|수열]]의 것이다. 이항분포 $b_{n,p}$는 [[binomial-distribution|이항분포]]의 것이다.

다음이 성립한다.

1. (짝수 개의 가운데 항) 자연수 $n$에서
   $$
   \frac{1}{\sqrt{1 + \frac{1}{2n}}} \le \sqrt{n\pi} \cdot \frac{C(2n, n)}{4^n} \le 1
   $$
   이고, 오른쪽 부등식은 등호 없이 $< 1$로 성립한다. 같은 내용을 $C(2n, n)$에 대하여 쓰면, $0$ 이상인 모든 정수 $n$에서
   $$
   \frac{4^n}{\sqrt{\pi\,(n + \frac{1}{2})}} \le C(2n, n)
   $$
   이고, 자연수 $n$에서 $C(2n, n) \le 4^n / \sqrt{n\pi}$이다.
2. (홀수 개의 가운데 항) $0$ 이상인 정수 $n$에서
   $$
   \begin{aligned}
   &\frac{C(2n + 1, n)}{2^{2n+1}} \\
   &\qquad = \frac{2n + 1}{2n + 2} \cdot \frac{C(2n, n)}{4^n}
   \end{aligned}
   $$
   이고, 자연수 $n$에서
   $$
   \begin{aligned}
   &\frac{1}{\bigl(1 + \frac{1}{2n}\bigr)\sqrt{1 + \frac{1}{2n}}} \\
   &\qquad \le \sqrt{n\pi} \cdot \frac{C(2n + 1, n)}{2^{2n+1}} \\
   &\qquad \le 1
   \end{aligned}
   $$
   이다.
3. (극한) $n$번째 항이 각각
   $$
   \begin{gathered}
   \sqrt{n\pi} \cdot \frac{C(2n, n)}{4^n}, \\
   \sqrt{n\pi} \cdot \frac{C(2n + 1, n)}{2^{2n+1}}, \\
   \sqrt{n} \cdot \frac{C(2n, n)}{4^n}, \\
   \frac{4^n\,(n!)^2}{\sqrt{n}\,(2n)!}
   \end{gathered}
   $$
   인 네 수열은 차례로 $1$, $1$, $1/\sqrt{\pi}$, $\sqrt{\pi}$로 수렴한다.
4. (이항분포의 가운데 값) 자연수 $n$에서 $b_{2n,1/2}(n) = C(2n, n)/4^n$이고, $0$ 이상인 정수 $n$에서 $b_{2n+1,1/2}(n) = C(2n + 1, n)/2^{2n+1}$이다.
:::

:::english
The binomial coefficient $C(n, k)$ is that of the entry on binomial coefficients, and the factorial $n!$ of an integer $n \ge 0$ is that of the entry on factorials from zero. The powers $4^n$ and $2^{2n+1}$ are those of the entry on powers of a real number, square roots are those of the entry on the existence of square roots, and sequences and their limits are those of the entry on sequences. The binomial distribution $b_{n,p}$ is that of the entry on the binomial distribution.

The following hold.

1. (Middle term for an even number) For every natural number $n$,
   $$
   \frac{1}{\sqrt{1 + \frac{1}{2n}}} \le \sqrt{n\pi} \cdot \frac{C(2n, n)}{4^n} \le 1 ,
   $$
   and the right-hand inequality holds strictly, as $< 1$. Written in terms of $C(2n, n)$: for every integer $n \ge 0$,
   $$
   \frac{4^n}{\sqrt{\pi\,(n + \frac{1}{2})}} \le C(2n, n) ,
   $$
   and for every natural number $n$, $C(2n, n) \le 4^n / \sqrt{n\pi}$.
2. (Middle term for an odd number) For every integer $n \ge 0$,
   $$
   \begin{aligned}
   &\frac{C(2n + 1, n)}{2^{2n+1}} \\
   &\qquad = \frac{2n + 1}{2n + 2} \cdot \frac{C(2n, n)}{4^n} ,
   \end{aligned}
   $$
   and for every natural number $n$,
   $$
   \begin{aligned}
   &\frac{1}{\bigl(1 + \frac{1}{2n}\bigr)\sqrt{1 + \frac{1}{2n}}} \\
   &\qquad \le \sqrt{n\pi} \cdot \frac{C(2n + 1, n)}{2^{2n+1}} \\
   &\qquad \le 1 .
   \end{aligned}
   $$
3. (Limits) The four sequences whose $n$th terms are, respectively,
   $$
   \begin{gathered}
   \sqrt{n\pi} \cdot \frac{C(2n, n)}{4^n}, \\
   \sqrt{n\pi} \cdot \frac{C(2n + 1, n)}{2^{2n+1}}, \\
   \sqrt{n} \cdot \frac{C(2n, n)}{4^n}, \\
   \frac{4^n\,(n!)^2}{\sqrt{n}\,(2n)!}
   \end{gathered}
   $$
   converge to $1$, $1$, $1/\sqrt{\pi}$ and $\sqrt{\pi}$, respectively.
4. (Middle values of binomial distributions) For every natural number $n$, $b_{2n,1/2}(n) = C(2n, n)/4^n$, and for every integer $n \ge 0$, $b_{2n+1,1/2}(n) = C(2n + 1, n)/2^{2n+1}$.
:::

## 직관

공정한 동전을 $2n$번 던져 앞면과 뒷면이 정확히 반씩 나올 확률은 $C(2n, n)/4^n$입니다((4)). 던지는 횟수가 늘면 이 확률은 $0$으로 가지만, 얼마나 빨리 가는지가 문제입니다. (1)은 그 확률이 $1/\sqrt{n\pi}$와 거의 같다는 것을, 비율의 오차까지 밝혀서 말합니다. 예컨대 $n = 50$(동전 $100$번)이면 비율은 $1/\sqrt{1.01}$과 $1$ 사이, 곧 $1$에서 $0.5$퍼센트 안쪽입니다.

$\pi$가 나오는 까닭은 [[values-of-wallis-integrals|월리스 적분의 값]]에 있습니다. 짝수 첨자의 월리스 적분은 이 확률에 $\pi/2$를 곱한 것이고, 바로 다음 홀수 첨자의 월리스 적분은 이 확률에 $2n+1$을 곱한 것의 역수입니다. 이웃한 두 월리스 적분은 거의 같으므로, 그 비 $(n + \frac{1}{2})\pi\,(C(2n, n)/4^n)^2$이 $1$ 근처에 있게 됩니다. 이것을 정리하면 (1)입니다.

정수론의 [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]은 자연수 $n$에서 $4^n/(2n) \le C(2n, n) \le 4^n$을 정수만으로 보였습니다. 이 항목의 (1)은 $\pi$를 써서 그것을 $1/\sqrt{n}$ 크기까지 좁힙니다.

## 증명

:::idea
$x_n = C(2n, n)/4^n$으로 두면 월리스 적분의 값에 의해 $W_{2n}/W_{2n+1} = (n + \frac12)\pi x_n^2$이다. 월리스 적분의 이웃한 두 값의 비는 $1$과 $\frac{2n+2}{2n+1}$ 사이에 있으므로 $n\pi x_n^2$이 $\frac{2n}{2n+1}$과 $\frac{4n(n+1)}{(2n+1)^2}$ 사이에 끼고, 제곱근을 취한다.
:::

:::hint
$\frac{4n(n+1)}{(2n+1)^2} < 1$은 $4n^2 + 4n < 4n^2 + 4n + 1$과 같습니다.
:::

:::hint
홀수 쪽에서는 $\frac{2n+1}{2n+2} \ge \frac{2n}{2n+1}$을 씁니다. 분모를 걷어 내면 $(2n+1)^2 \ge 2n(2n+2)$입니다.
:::

:::proof
"값 (1)"처럼 쓴 것은 [[values-of-wallis-integrals|월리스 적분의 값]]의 번호이고, "어림 (2)"는 [[limit-of-wallis-integrals|월리스 적분의 어림과 극한]]의 번호, "거듭제곱 (2)"는 [[power-of-a-real-number|실수의 거듭제곱]]의 번호, "제곱근 (2)"는 [[square-root-exists|제곱근의 존재]]의 번호, "순서 성질 (4)"는 [[order-properties-of-reals]]의 번호, "극한의 연산 (4)"는 [[limit-of-sum-and-product|극한의 사칙연산]]의 번호이다. 월리스 적분 $W_m$은 [[wallis-integrals|월리스 적분]]의 것이고, 그 항목의 (6)에 의해 모두 양수이다.

$0$ 이상인 정수 $n$에 대하여 $x_n = C(2n, n)/4^n$으로 두자(이 증명 안에서만 쓰는 이름이다). 값 (2)에 의해 $C(2n, n)$은 자연수이고 거듭제곱 (6)의 (i)에 의해 $4^n > 0$이므로 $x_n > 0$이다.

**1의 증명.** 값 (1), (2)에 의해 $W_{2n} = \frac{\pi}{2}x_n$이고 $W_{2n+1} = \frac{1}{(2n + 1)x_n}$이므로
$$
\begin{aligned}
\frac{W_{2n}}{W_{2n+1}} &= \frac{\pi}{2}\,(2n + 1)\,x_n^2 \\
&= \Bigl(n + \frac{1}{2}\Bigr)\pi x_n^2
\end{aligned}
$$
이다. 어림 (2)를 $2n$에 쓰면
$$
1 \le \Bigl(n + \frac{1}{2}\Bigr)\pi x_n^2 \le \frac{2n + 2}{2n + 1}
$$
이다. 이것을 (가)라 부른다.

*둘째 꼴의 왼쪽.* (가)의 왼쪽을 양수 $\pi(n + \frac12)$로 나누면 $\frac{1}{\pi(n + \frac12)} \le x_n x_n$이다. 제곱근 (2)에 의해 제곱근은 순서를 지키고 $\sqrt{x_n x_n} = x_n$이며, $\sqrt{a}\,\sqrt{1/a} = \sqrt{1} = 1$이므로 $\sqrt{1/a} = 1/\sqrt{a}$이다($0 < a$). 따라서 $\frac{1}{\sqrt{\pi(n + \frac12)}} \le x_n$이고, 양쪽에 $4^n$을 곱하면 둘째 꼴의 왼쪽 부등식이다. 이것은 $n = 0$에서도 성립한다.

*첫째 꼴.* 이제 $n$이 자연수라 하자. (가)에 양수 $\frac{n}{n + \frac12} = \frac{2n}{2n + 1}$을 곱하면
$$
\begin{aligned}
\frac{2n}{2n + 1} &\le n\pi x_n^2 \\
&\le \frac{2n}{2n + 1} \cdot \frac{2n + 2}{2n + 1} \\
&= \frac{4n(n + 1)}{(2n + 1)^2}
\end{aligned}
$$
이다. 왼쪽 끝은 분자와 분모를 $2n$으로 나눈 $\bigl(1 + \frac{1}{2n}\bigr)^{-1}$이다. 오른쪽 끝은 $4n(n + 1) = 4n^2 + 4n < 4n^2 + 4n + 1 = (2n + 1)^2$이므로 $1$보다 작다(순서 성질 (6)의 (iv)). 제곱근 (2)에 의해 제곱근을 취해도 $\le$와 $<$가 지켜지고, $\sqrt{n\pi x_n^2} = \sqrt{n\pi}\,\sqrt{x_n x_n} = \sqrt{n\pi}\,x_n$이며 $\sqrt{1} = 1$이므로
$$
\frac{1}{\sqrt{1 + \frac{1}{2n}}} \le \sqrt{n\pi}\,x_n < 1
$$
이다. 왼쪽 끝은 앞 문단의 $\sqrt{1/a} = 1/\sqrt{a}$를 썼다. 오른쪽의 $\sqrt{n\pi}\,x_n < 1$을 양수 $\sqrt{n\pi}$로 나누고 $4^n$을 곱하면 $C(2n, n) \le 4^n/\sqrt{n\pi}$이다.

**2의 증명.** 값 (4)의 첫째 등식에 의해 $C(2n + 1, n) = \frac{2n + 1}{n + 1}\,C(2n, n)$이다. 거듭제곱 (1), (2)의 (ii)와 $2 \cdot 2 = 4$에 의해 $2^{2n+1} = 2^{2n} \cdot 2 = (2^2)^n \cdot 2 = 2 \cdot 4^n$이므로
$$
\begin{aligned}
&\frac{C(2n + 1, n)}{2^{2n+1}} \\
&\qquad = \frac{2n + 1}{(n + 1) \cdot 2 \cdot 4^n}\,C(2n, n) \\
&\qquad = \frac{2n + 1}{2n + 2}\,x_n
\end{aligned}
$$
이다. 이제 $n$이 자연수라 하자. $(2n + 1)^2 = 4n^2 + 4n + 1 \ge 4n^2 + 4n = 2n(2n + 2)$이므로
$$
1 \ge \frac{2n + 1}{2n + 2} \ge \frac{2n}{2n + 1} = \frac{1}{1 + \frac{1}{2n}}
$$
이다. 이것과 (1)의 첫째 꼴을, 모두 양수이므로 순서 성질 (11)의 (i)로 곱하면 (2)의 부등식을 얻는다.

**4의 증명.** $p = 1/2$이면 $q = 1 - 1/2 = 1/2$이다. [[binomial-distribution|이항분포]]의 정의에 의해 자연수 $n$에서 $b_{2n,1/2}(n) = C(2n, n)(1/2)^n(1/2)^{2n-n}$이고, 거듭제곱 (2)의 (iii)과 (3)에 의해 $(1/2)^n(1/2)^n = (1/4)^n = (4^n)^{-1}$이다. 또 $b_{2n+1,1/2}(n) = C(2n + 1, n)(1/2)^n(1/2)^{n+1}$이고, 거듭제곱 (2)의 (i)과 (3)에 의해 $(1/2)^n(1/2)^{n+1} = (1/2)^{2n+1} = (2^{2n+1})^{-1}$이다.

**3의 증명.** $r_n = 1 + \frac{1}{2n}$으로 두자. [[basic-limits|기본적인 극한]]의 (2)와 극한의 연산 (5)에 의해 $r_n$은 $1$로 수렴하고, [[limit-of-absolute-value-and-square-root|절댓값과 제곱근의 극한]]의 (2)에 의해 $\sqrt{r_n}$은 $\sqrt{1} = 1$로 수렴한다. 모든 항이 양수이므로 극한의 연산 (4), (3)에 의해 $1/\sqrt{r_n}$과 $1/(r_n\sqrt{r_n})$은 $1$로 수렴한다. (1)의 첫째 꼴과 (2)의 부등식의 양 끝이 $1$로 수렴하므로 [[squeeze-lemma|조임 정리]]의 (1)에 의해 처음 두 수열은 $1$로 수렴한다.

제곱근 (2)에 의해 $\sqrt{n\pi} = \sqrt{n}\,\sqrt{\pi}$이므로 $\sqrt{n}\,x_n = (\sqrt{\pi})^{-1}\sqrt{n\pi}\,x_n$이고, 극한의 연산 (5)에 의해 셋째 수열은 $1/\sqrt{\pi}$로 수렴한다. 값 (3)에 의해 $(n!)^2/(2n)! = 1/C(2n, n)$이므로 넷째 수열의 항은 $1/(\sqrt{n}\,x_n)$이다. 셋째 수열의 극한 $1/\sqrt{\pi}$는 $0$이 아니고 모든 항이 양수이므로, 극한의 연산 (4)에 의해 넷째 수열은 $\sqrt{\pi}$로 수렴한다. $\blacksquare$
:::

## 예시와 반례

:::example[동전 열 번에서 다섯 번]
$n = 5$이면 $C(10, 5) = 252$이고 $4^5 = 1024$이므로 $b_{10,1/2}(5) = 252/1024 = 63/256$입니다. (1)은
$$
\frac{1}{\sqrt{1.1}} \le \sqrt{5\pi}\cdot\frac{63}{256} < 1
$$
을 말합니다. [[trigonometric-values-and-pi-estimates]]의 (3)의 $3 < \pi < 16/5$에서 $15 < 5\pi < 16$이므로 $\sqrt{5\pi} < 4$이고, 따라서 가운데 항은 $\frac{63}{64}$보다 작다는 것도 바로 보입니다. 소수로 계산하면 가운데 항은 약 $0.9754$, 왼쪽 끝은 약 $0.9535$입니다. 여기서 $C(10, 5) = 252$는 [[values-of-wallis-integrals|월리스 적분의 값]]의 (3)의 $(5!)^2\,C(10, 5) = 10!$, 곧 $14400 \cdot C(10, 5) = 3628800$에서 나옵니다.
:::

:::counterexample[n = 0 에서 위 어림의 꼴]
(1)의 첫째 꼴과 위 끝 $C(2n, n) \le 4^n/\sqrt{n\pi}$는 자연수 $n$에서만 진술됩니다. $n = 0$이면 $\sqrt{n\pi} = 0$이어서 위 끝의 분모가 $0$이고, 첫째 꼴의 가운데 항은 $0$이 되어 왼쪽 끝의 $\frac{1}{2n}$은 뜻이 없습니다. 반면 아래 끝 $C(0, 0) = 1 \ge 1/\sqrt{\pi/2}$는 성립합니다. $\pi/2 \ge 1$([[definition-of-pi|원주율]]의 (4))이므로 $\sqrt{\pi/2} \ge 1$이기 때문입니다.
:::

## 역사와 맥락

Cerf 는 월리스 적분이 보통 스털링 공식을 증명하는 데 쓰인다고 적습니다. 먼저 어떤 양수 상수 $C$에 대하여 $n!$과 $C(n/e)^n\sqrt{n}$의 비가 $1$로 간다는 것을 보이고, 그것을 $W_{2n}$의 식에 넣어 $C = \sqrt{2\pi}$를 얻는 두 단계입니다. 그리고 드무아브르–라플라스 정리를 증명하는 데 필요한 것이 가운데 확률의 극한 하나뿐이라면, 이 두 단계를 모두 건너뛰고 (1)의 부등식에서 그 극한을 바로 얻을 수 있다고 적습니다.

## 확인 질문

:::check[n = 1 에서 (1)의 세 수는 무엇인가?]
$C(2, 1)/4 = 1/2$이므로 가운데 항은 $\sqrt{\pi}/2$이고, 왼쪽 끝은 $1/\sqrt{3/2} = \sqrt{2/3}$입니다. (1)은 $\sqrt{2/3} \le \sqrt{\pi}/2 < 1$, 제곱하면 $\frac{2}{3} \le \frac{\pi}{4} < 1$, 곧 $\frac{8}{3} \le \pi < 4$를 말합니다. 이것은 [[definition-of-pi|원주율]]의 (4)의 $\pi < 4$와 맞고, 아래 끝은 $2 < \pi$보다 좁습니다.
:::

:::check[홀수 개의 가운데 항 C(2n+1, n)/2^(2n+1) 은 짝수 개의 가운데 항보다 작은가?]
그렇습니다. (2)의 등식에서 곱하는 수 $\frac{2n+1}{2n+2}$이 $1$보다 작고 $C(2n, n)/4^n > 0$이므로 그렇습니다. 예컨대 $n = 1$이면 $C(3, 1)/8 = 3/8 < 1/2 = C(2, 1)/4$입니다.
:::
