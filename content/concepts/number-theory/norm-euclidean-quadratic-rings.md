---
title: 노름 유클리드인 이차 정수환
title_en: Norm-Euclidean Quadratic Rings of Integers
aliases: [노름 유클리드, 노름으로 하는 나머지 있는 나눗셈, 반올림 논법, norm-Euclidean, Euclidean quadratic rings]
kind: theorem
field: number-theory
msc: ["11R11", "13F07"]
level: undergrad
summary: d 가 −11, −7, −3, −2, −1, 2, 3, 5, 13 가운데 하나이면 이차 수체의 모든 원소 γ 에 대하여 좌표를 반올림해 얻은 κ ∈ 𝒪_d 가 |Nm_d(γ − κ)| ≤ 15/16 을 만족한다. 따라서 𝒪_d 에서 노름의 절댓값이 줄어드는 나머지 있는 나눗셈이 되고, 노름의 절댓값은 유클리드 함수이며, 𝒪_d 는 유클리드 정역이자 주 아이디얼 정역이자 유일 인수분해 정역이다.
requires: [divisibility-in-integral-domains, unique-factorization-domain, principal-ideal-domain, order-properties-of-reals, absolute-value, floor-function, quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, integral-basis-of-quadratic-field, subrings-z-sqrt-d-in-ring-of-integers, euclidean-domain, euclidean-domain-is-a-pid, euclidean-domain-is-a-ufd, gaussian-integers-are-euclidean, norm-of-gaussian-integer, norm-and-divisibility-in-quadratic-ring]
proof: full
sources:
  - ref: greicius-elementary-number-theory
    loc: "Quadratic rings of integers, Ring of integers 소절, d_norm_euclidean source/s_ring_integers.ptx:473–493, th_norm_euc :497–526, 그 앞 문단 :470–472; Factorization in Gaussian integers 절, Division and Euclidean algorithms 소절, th_div_alg_gauss source/s_gauss_factorization.ptx:7–57"
    checked: original
    note: "d_norm_euclidean 은 모든 α, β ∈ O_K, β ≠ 0 에 대하여 α = γβ + δ 이고 0 ≤ |N_K(δ)| ≤ |N_K(β)| 인 γ, δ 가 있을 때 O_K 가 norm-Euclidean 이라고 정의한다. 둘째 조건은 등호를 허락하고, 이 항목의 (2)는 |Nm_d(r)| < |Nm_d(β)| 이다. th_norm_euc 는 norm-Euclidean 인 O_K 에서 최대공약원과 베주 꼴, 기약원과 소원의 일치, 분해의 존재와 유일성을 진술하고, 증명은 Z[i] 의 경우에서 'adapted immediately' 라고만 한다. 이 항목의 (4)가 같은 결론을 유클리드 정역의 정리들로 얻는다. d_norm_euclidean 바로 앞 문단(471행)은 Z[i] 를 다룰 때 가우스 노름이 나눗셈 성질을 갖는다는 것을 썼다고 적고, th_div_alg_gauss 는 Z[i] 에서 몫의 실수부와 허수부를 반올림해 s² + t² ≤ 1/4 + 1/4 = 1/2 로 0 ≤ N(r) < N(β) 를 보인다. 이 항목의 (1)–(3)에서 d = −1 인 경우와 같은 길이다. 'Euclidean', 'norm-Euclidean', 'division algorithm' 으로 이 원본을 찾아보면 d = −1 이 아닌 d 에서 O_K 가 norm-Euclidean 인지는 진술되어 있지 않다."
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Euclidean Domains 소절, Example 18.20 (pp.231–232), Factorization in D[x] 소절, Remark 18.33 (p.234); 18.4절 Exercises, 연습문제 11(d) (p.236)"
    checked: original
    note: "Example 18.20 은 Z[i] 에서 zw⁻¹ 의 실수부와 허수부를 가장 가까운 정수로 반올림해 ν(a + bi) = a² + b² 가 유클리드 함수임을 보인다. 이 항목의 (1)의 d ≡ 2, 3 (mod 4) 쪽 반올림과 같은 길이다. 출처가 적은 '|n_i/(a² + b²)| ≤ 1/2' 의 분모는 앞의 식에 비추어 c² + d² 이다. 연습문제 11(d)는 Z[√2 i] 가 ν(a + b√2 i) = a² + 2b² 로 유클리드 정역임을 보이게 하고, 이 항목의 (3)에서 d = −2 인 경우와 같다. Remark 18.33 은 유클리드 정역이 아닌 주 아이디얼 정역이 있다고만 적는다."
  - ref: macdonald-modern-algebra
    loc: "Domains 장, Euclidean Domains (EDs) 절, Example ex-gaussian-integers-are-an-ed main.ptx:12390–12407; Principal Ideal Domains (PIDs) 절, Example ex-pid-not-ed :12562–12568"
    checked: original
    note: "ex-gaussian-integers-are-an-ed 는 α/β = p + qi 의 p, q 에 |p − s| ≤ 1/2, |q − t| ≤ 1/2 인 정수 s, t 를 골라 N(r) ≤ N(β)(1/4 + 1/4) < N(β) 를 얻는다. 이 항목의 (1)–(3)에서 d = −1 인 경우와 같은 길이다. 출처는 r = β(p + qi) − β(s + ti) 를 같은 줄에서 β(s + ti − (p + qi)) 로 다시 쓰는데 두 식은 부호가 다르고, 노름은 같다. 또 q 를 허수부와 몫의 두 뜻으로 쓴다. ex-pid-not-ed 는 Z[(1 + √−19)/2] 가 주 아이디얼 정역이지만 유클리드 정역이 아니라고 적고 증명은 하지 않는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 노름 유클리드 어림을 다시 계산하고 출처 오류 지적을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 노름 $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 유클리드 함수와 유클리드 정역은 [[euclidean-domain|유클리드 정역]]의 것이다. 주 아이디얼 정역은 [[principal-ideal-domain|주 아이디얼 정역]], 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]], 기약원과 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

**설정.** $d$는 다음 아홉 정수 가운데 하나이다.
$$
-11,\ -7,\ -3,\ -2,\ -1,\ 2,\ 3,\ 5,\ 13
$$
이 가운데 $-11, -7, -3, 5, 13$은 $4$로 나눈 나머지가 $1$이고, $-2, -1, 2, 3$은 나머지가 $2$이거나 $3$이다.

다음이 성립한다.

1. (반올림) $\gamma \in \iota(\mathbb{Q})(\sqrt{d})$라 하자. $\kappa \in \mathcal{O}_d$를 다음처럼 정한다.
   - $d \equiv 2, 3 \pmod 4$이면 $\gamma = u + v\sqrt{d}$($u$, $v$는 유리수)라 쓰고 $m = \lfloor u + \frac{1}{2} \rfloor$, $n = \lfloor v + \frac{1}{2} \rfloor$, $\kappa = m + n\sqrt{d}$로 둔다.
   - $d \equiv 1 \pmod 4$이면 $\gamma = u + v \cdot \frac{1 + \sqrt{d}}{2}$($u$, $v$는 유리수)라 쓰고 $n = \lfloor v + \frac{1}{2} \rfloor$, $t = v - n$, $m = \lfloor u + \frac{t}{2} + \frac{1}{2} \rfloor$, $\kappa = m + n \cdot \frac{1 + \sqrt{d}}{2}$로 둔다.

   그러면 $|\operatorname{Nm}_d(\gamma - \kappa)|$는 $d = -1, -2$이면 $\frac{1 + |d|}{4}$ 이하, $d = 2, 3$이면 $\frac{d}{4}$ 이하, $d = -3, -7, -11$이면 $\frac{4 + |d|}{16}$ 이하, $d = 5, 13$이면 $\frac{d}{16}$ 이하이다. 어느 경우든 $|\operatorname{Nm}_d(\gamma - \kappa)| \le \frac{15}{16}$이다.
2. (노름이 줄어드는 나눗셈) 모든 $\alpha, \beta \in \mathcal{O}_d$에 대하여 $\beta \ne 0$이면
   $$
   \begin{aligned}
   &\alpha = \beta q + r, \\
   &16\,|\operatorname{Nm}_d(r)| \le 15\,|\operatorname{Nm}_d(\beta)|
   \end{aligned}
   $$
   인 $q, r \in \mathcal{O}_d$가 있다. 이때 $|\operatorname{Nm}_d(r)| < |\operatorname{Nm}_d(\beta)|$이다. 그런 $q$로 (1)에서 $\gamma = \alpha\beta^{-1}$으로 얻은 $\kappa$를 잡을 수 있다.
3. (유클리드 함수) $0$이 아닌 $\alpha \in \mathcal{O}_d$에서 값이 $|\operatorname{Nm}_d(\alpha)|$인 함수 $\mathcal{O}_d - \{0\} \to \{n \in \mathbb{Z} : n \ge 0\}$은 $\mathcal{O}_d$의 유클리드 함수이다. 따라서 $\mathcal{O}_d$는 유클리드 정역이다.
4. (주 아이디얼 정역과 유일 인수분해 정역) $\mathcal{O}_d$는 주 아이디얼 정역이고 유일 인수분해 정역이다. $\mathcal{O}_d$의 원소가 기약원인 것은 정확히 소원일 때이다.
5. (가우스 정수) $d = -1$이면 $\mathcal{O}_{-1} = \mathbb{Z}[i]$이고, (3)의 함수는 [[gaussian-integers-are-euclidean|가우스 정수는 유클리드 정역]]의 (2)의 유클리드 함수 $N$과 같은 함수이다.
:::

:::english
Let $d \in \{-11, -7, -3, -2, -1, 2, 3, 5, 13\}$.

1. For every $\gamma$ in the quadratic field, rounding its coordinates (in the basis $1, \sqrt{d}$ or $1, \frac{1 + \sqrt{d}}{2}$) gives $\kappa \in \mathcal{O}_d$ with $|\operatorname{Nm}_d(\gamma - \kappa)| \le \frac{15}{16}$; more precisely the bound is $\frac{1 + |d|}{4}$, $\frac{d}{4}$, $\frac{4 + |d|}{16}$, $\frac{d}{16}$ in the four cases.
2. For $\alpha, \beta \in \mathcal{O}_d$ with $\beta \ne 0$ there are $q, r$ with $\alpha = \beta q + r$ and $16|\operatorname{Nm}_d(r)| \le 15|\operatorname{Nm}_d(\beta)|$.
3. $|\operatorname{Nm}_d|$ is a Euclidean function, so $\mathcal{O}_d$ is a Euclidean domain.
4. Hence $\mathcal{O}_d$ is a PID and a UFD, and irreducible elements are prime.
5. For $d = -1$ this Euclidean function is the norm $N$ on $\mathbb{Z}[i]$.
:::

## 직관

정수에서 $a$를 $b$로 나눌 때는 $a/b$에 가까운 정수 $q$를 잡아 나머지 $r = a - bq$를 작게 만듭니다. 여기서도 같은 일을 합니다. $\alpha\beta^{-1}$은 이차 수체의 원소이고, 그 좌표를 가장 가까운 정수로 반올림한 $\kappa$는 $\mathcal{O}_d$의 원소입니다. 반올림한 오차는 좌표마다 $\frac{1}{2}$ 이하이므로 $\gamma - \kappa$의 노름은 작은 상수 이하가 되고, $r = \beta(\gamma - \kappa)$의 노름은 $\beta$의 노름에 그 상수를 곱한 것 이하가 됩니다. 상수가 $1$보다 작으면 나머지의 노름이 줄어듭니다.

상수가 $1$보다 작은지는 $|d|$가 얼마나 작은지에 달려 있습니다. $d < 0$이면 노름은 한 오차의 제곱에 다른 오차의 제곱의 $|d|$배를 더한 것이라 $|d|$가 크면 이 어림의 상수가 $1$을 넘습니다. $d \equiv 1 \pmod 4$인 쪽은 둘째 기저 원소가 $\frac{1 + \sqrt{d}}{2}$라서 $\sqrt{d}$의 계수의 오차가 $\frac{1}{4}$ 이하로 줄고, 그래서 $d = -11$이나 $d = 13$까지 버팁니다. $d > 0$이면 노름이 두 제곱의 차이므로, 양수 쪽은 $\frac{1}{4}$을 넘지 못하고 음수 쪽만 $d$에 따라 커집니다.

## 증명

:::idea
(1)은 반올림의 오차가 $\frac{1}{2}$ 이하라는 것과 노름의 식이다. (2)는 $\gamma = \alpha\beta^{-1}$에 (1)을 쓰고 $r = \beta(\gamma - \kappa)$로 둔다. (3)–(4)는 유클리드 정역의 정의와 정리들이다. 이 반올림이 노름이 가장 작은 $\kappa$를 준다는 보장은 쓰지 않는다. (1)의 상한만 쓴다.
:::

:::proof
**쓰는 사실.** 유리수 $x$와 $m = \lfloor x + \frac{1}{2} \rfloor$에 대하여 $|x - m| \le \frac{1}{2}$이고 $(x - m)^2 \le \frac{1}{4}$이다. [[floor-function|바닥 함수]]의 (1)에 의해 $m \le x + \frac{1}{2} < m + 1$이므로 $-\frac{1}{2} < x - m \le \frac{1}{2}$이고, [[absolute-value|절댓값]]의 (7)에 의해 $|x - m| \le \frac{1}{2}$이다. 절댓값의 (5)에 의해 $(x - m)^2 = |x - m|\,|x - m|$이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (11)에 의해 이것은 $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$ 이하이다. 또 모든 유리수의 제곱은 $0$ 이상이다.

**(1)** 경우를 나눈다.

$d \equiv 2, 3 \pmod 4$: [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (2)의 (iii)에 의해 $\gamma = u + v\sqrt{d}$인 유리수 $u$, $v$가 있고, 같은 항목의 (1)의 (iii)에 의해 $\kappa = m + n\sqrt{d} \in \mathcal{O}_d$이다. $a = u - m$, $b = v - n$이라 하면 $\gamma - \kappa = a + b\sqrt{d}$이고 쓰는 사실에 의해 $a^2 \le \frac{1}{4}$, $b^2 \le \frac{1}{4}$이다. [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $\operatorname{Nm}_d(\gamma - \kappa) = a^2 - db^2$이다.

- $d = -1, -2$: $\operatorname{Nm}_d(\gamma - \kappa) = a^2 + |d|\,b^2$은 $0$ 이상이고 $\frac{1}{4} + \frac{|d|}{4} = \frac{1 + |d|}{4}$ 이하이다.
- $d = 2, 3$: $a^2 \ge 0$이고 $db^2 \le \frac{d}{4}$이므로
  $$
  -\frac{d}{4} \le a^2 - db^2 \le \frac{1}{4} \le \frac{d}{4}
  $$
  이다. 절댓값의 (7)에 의해 $|\operatorname{Nm}_d(\gamma - \kappa)| \le \frac{d}{4}$이다.

$d \equiv 1 \pmod 4$: 이차 수체의 정수환의 꼴의 (2)의 (iii)에 의해 $\gamma = u + v \cdot \frac{1 + \sqrt{d}}{2}$인 유리수 $u$, $v$가 있고, 같은 항목의 (2)의 (ii)에 의해 $\kappa = m + n \cdot \frac{1 + \sqrt{d}}{2} \in \mathcal{O}_d$이다. $S = u + \frac{t}{2} - m$이라 하자. 쓰는 사실에 의해 $t^2 \le \frac{1}{4}$이고, $u + \frac{t}{2}$에 쓰는 사실을 쓰면 $S^2 \le \frac{1}{4}$이다. $v - n = t$이므로
$$
\begin{aligned}
\gamma - \kappa &= (u - m) + t \cdot \tfrac{1 + \sqrt{d}}{2} \\
&= S + \tfrac{t}{2}\sqrt{d}
\end{aligned}
$$
이고, 노름과 대각합의 (1)에 의해 $\operatorname{Nm}_d(\gamma - \kappa) = S^2 - \frac{d}{4}t^2$이다. $\frac{t^2}{4} \le \frac{1}{16}$이다.

- $d = -3, -7, -11$: $\operatorname{Nm}_d(\gamma - \kappa) = S^2 + \frac{|d|}{4}t^2$은 $0$ 이상이고 $\frac{1}{4} + \frac{|d|}{16} = \frac{4 + |d|}{16}$ 이하이다.
- $d = 5, 13$: $S^2 \ge 0$이고 $\frac{d}{4}t^2 \le \frac{d}{16}$이며 $d > 4$이므로
  $$
  -\frac{d}{16} \le S^2 - \frac{d}{4}t^2 \le \frac{1}{4} < \frac{d}{16}
  $$
  이다. 절댓값의 (7)에 의해 $|\operatorname{Nm}_d(\gamma - \kappa)| \le \frac{d}{16}$이다.

네 상한은 $d$마다 차례로 $\frac{2}{4}, \frac{3}{4}$($d = -1, -2$), $\frac{2}{4}, \frac{3}{4}$($d = 2, 3$), $\frac{7}{16}, \frac{11}{16}, \frac{15}{16}$($d = -3, -7, -11$), $\frac{5}{16}, \frac{13}{16}$($d = 5, 13$)이고 모두 $\frac{15}{16}$ 이하이다.

**(2)** $\beta \ne 0$이므로 [[quadratic-field|이차 수체]]의 정의에 의해 $\iota(\mathbb{Q})(\sqrt{d})$는 $\mathbb{C}$의 부분체이므로 $\gamma = \alpha\beta^{-1} \in \iota(\mathbb{Q})(\sqrt{d})$이다. (1)의 $\kappa$를 $q$로 잡고 $r = \alpha - \beta q$라 하자. $\alpha$, $\beta$, $q$가 $\mathcal{O}_d$에 속하고 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (1)에 의해 $\mathcal{O}_d$는 부분환이므로 $r \in \mathcal{O}_d$이다. 또 $r = \beta(\alpha\beta^{-1} - q) = \beta(\gamma - \kappa)$이므로, 노름과 대각합의 (2)의 (i)과 절댓값의 (4)에 의해
$$
|\operatorname{Nm}_d(r)| = |\operatorname{Nm}_d(\beta)|\,|\operatorname{Nm}_d(\gamma - \kappa)|
$$
이고, (1)과 실수의 순서의 성질의 (11)에 의해 이것은 $\frac{15}{16}|\operatorname{Nm}_d(\beta)|$ 이하이다. [[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]의 (3)에 의해 $|\operatorname{Nm}_d(\beta)| \ge 1 > 0$이므로 $\frac{15}{16}|\operatorname{Nm}_d(\beta)| < |\operatorname{Nm}_d(\beta)|$이다.

**(3)** 함수를 $\nu$라 하자. 노름과 나누어떨어짐의 (3)에 의해 $0$이 아닌 $\alpha$에서 $\nu(\alpha)$는 자연수이므로 $\nu$의 값은 $0$ 이상인 정수이다.

- (i) $0$이 아닌 $\alpha$, $\beta$에서 노름과 대각합의 (2)의 (i)과 절댓값의 (4)에 의해 $\nu(\alpha\beta) = \nu(\alpha)\nu(\beta)$이다. $\nu(\beta) \ge 1$이고 $\nu(\alpha) \ge 0$이므로 실수의 순서의 성질의 (11)에 의해 $\nu(\alpha)\nu(\beta) \ge \nu(\alpha)$이다.
- (ii) $\beta \ne 0$이면 (2)의 $q$, $r$은 $\alpha = \beta q + r$을 만족하고, $r \ne 0$이면 $\nu(r) < \nu(\beta)$이다. 따라서 "$r = 0$이거나 $\nu(r) < \nu(\beta)$"이다.

두 조건이 성립하므로 $\nu$는 [[euclidean-domain|유클리드 정역]]의 뜻의 유클리드 함수이다.

**(4)** (3)에 의해 $\mathcal{O}_d$는 유클리드 정역이다. [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역]]의 (3)과 (4)에 의해 $\mathcal{O}_d$는 주 아이디얼 정역이고 기약원인 것은 정확히 소원일 때이며, [[euclidean-domain-is-a-ufd|유클리드 정역은 유일 인수분해 정역]]의 (2)에 의해 유일 인수분해 정역이다.

**(5)** [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 (4)의 (ii)에 의해 $\mathcal{O}_{-1} = \mathbb{Z}[i]$이다. 노름과 대각합의 (6)의 (ii)에 의해 모든 가우스 정수 $\alpha$에서 $\operatorname{Nm}_{-1}(\alpha) = N(\alpha)$이고, [[norm-of-gaussian-integer|가우스 정수의 노름]]에 의해 $N(\alpha) \ge 0$이므로 절댓값의 (1)에 의해 $|\operatorname{Nm}_{-1}(\alpha)| = N(\alpha)$이다. 두 함수는 정의역 $\mathbb{Z}[i] - \{0\}$이 같고 값이 같으므로 같은 함수이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 2 에서 7 + 3√2 를 1 + 2√2 로 나누기]
$\beta = 1 + 2\sqrt{2}$의 노름은 $1 - 8 = -7$이고, [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (2)의 (iii)으로
$$
\begin{aligned}
\gamma &= (7 + 3\sqrt{2})\,\beta^{-1} \\
&= \tfrac{(7 + 3\sqrt{2})(1 - 2\sqrt{2})}{-7} \\
&= \tfrac{5}{7} + \tfrac{11}{7}\sqrt{2}
\end{aligned}
$$
입니다. $\lfloor \frac{5}{7} + \frac{1}{2} \rfloor = \lfloor \frac{17}{14} \rfloor = 1$이고 $\lfloor \frac{11}{7} + \frac{1}{2} \rfloor = \lfloor \frac{29}{14} \rfloor = 2$이므로 $\kappa = 1 + 2\sqrt{2}$입니다. $\gamma - \kappa = -\frac{2}{7} - \frac{3}{7}\sqrt{2}$의 노름은 $\frac{4}{49} - \frac{18}{49} = -\frac{2}{7}$이고, 나머지는
$$
\begin{aligned}
r &= (7 + 3\sqrt{2}) - (1 + 2\sqrt{2})^2 \\
&= -2 - \sqrt{2}
\end{aligned}
$$
입니다. $\operatorname{Nm}_2(r) = 4 - 2 = 2 = (-7)\cdot(-\frac{2}{7})$이고 $|2| < |-7|$입니다.
:::

:::example[d = −11 에서 6 + 5√−11 을 2 + √−11 로 나누기]
$\beta = 2 + \sqrt{-11}$의 노름은 $4 + 11 = 15$이고
$$
\begin{aligned}
\gamma &= \tfrac{(6 + 5\sqrt{-11})(2 - \sqrt{-11})}{15} \\
&= \tfrac{67}{15} + \tfrac{4}{15}\sqrt{-11}
\end{aligned}
$$
입니다. 둘째 기저 원소 $\frac{1 + \sqrt{-11}}{2}$로 쓰면 $v = 2 \cdot \frac{4}{15} = \frac{8}{15}$, $u = \frac{67}{15} - \frac{4}{15} = \frac{21}{5}$입니다. $n = \lfloor \frac{8}{15} + \frac{1}{2} \rfloor = 1$, $t = -\frac{7}{15}$, $u + \frac{t}{2} = \frac{119}{30}$, $m = \lfloor \frac{119}{30} + \frac{1}{2} \rfloor = 4$이므로
$$
\kappa = 4 + \tfrac{1 + \sqrt{-11}}{2} = \tfrac{9}{2} + \tfrac{1}{2}\sqrt{-11}
$$
이고 $\gamma - \kappa = -\frac{1}{30} - \frac{7}{30}\sqrt{-11}$의 노름은 $\frac{1 + 539}{900} = \frac{3}{5}$입니다. 나머지 $r = (6 + 5\sqrt{-11}) - \beta\kappa = \frac{5}{2} - \frac{1}{2}\sqrt{-11}$의 노름은 $\frac{25 + 11}{4} = 9 < 15$입니다.

$\gamma$의 좌표 $\frac{67}{15}$, $\frac{4}{15}$를 $1$, $\sqrt{-11}$에 대해 그대로 반올림해 $\kappa' = 4$로 잡으면 $\gamma - \kappa' = \frac{7}{15} + \frac{4}{15}\sqrt{-11}$의 노름은 $\frac{49 + 176}{225} = 1$이어서, 나머지의 노름이 $\beta$의 노름 $15$와 같아집니다. 이 $\gamma$에서는 $1$, $\sqrt{-11}$에 관한 좌표를 반올림한 $\kappa'$로는 노름이 줄지 않고, (1)처럼 $1$, $\frac{1 + \sqrt{-11}}{2}$에 관한 좌표를 반올림하면 줄어듭니다.
:::

:::counterexample[d = −5 에서 1 + √−5 를 2 로 나누기]
$d = -5$는 설정의 아홉 정수에 들지 않습니다. $\alpha = 1 + \sqrt{-5}$, $\beta = \iota(2)$이면 $\gamma = \frac{1}{2} + \frac{1}{2}\sqrt{-5}$이고, $\mathcal{O}_{-5}$의 어떤 원소 $q = m + n\sqrt{-5}$를 잡아도
$$
\operatorname{Nm}_{-5}(\gamma - q) = \bigl(\tfrac{1}{2} - m\bigr)^2 + 5\bigl(\tfrac{1}{2} - n\bigr)^2
$$
입니다. 정수 $m$에 대하여 $m \le 0$이면 $\frac{1}{2} - m \ge \frac{1}{2}$, $m \ge 1$이면 $m - \frac{1}{2} \ge \frac{1}{2}$이므로 이 값은 $\frac{1}{4} + \frac{5}{4} = \frac{3}{2}$ 이상입니다. 그래서 나머지 $r = \alpha - \beta q = \beta(\gamma - q)$의 노름은 $4 \cdot \frac{3}{2} = 6$ 이상이고 $\beta$의 노름 $4$보다 큽니다. 이 한 쌍에서 노름의 절댓값이 줄어드는 나눗셈이 없으므로 $|\operatorname{Nm}_{-5}|$는 $\mathcal{O}_{-5}$의 유클리드 함수가 아닙니다.
:::

## 확인 질문

:::check[(1)의 반올림이 늘 노름의 절댓값이 가장 작은 $\kappa$를 주는가?]
그렇지 않습니다. $d = 3$이고 $\gamma = \frac{1}{2}\sqrt{3}$이면 $u = 0$, $v = \frac{1}{2}$이므로 $m = 0$, $n = \lfloor 1 \rfloor = 1$, $\kappa = \sqrt{3}$이고 $\gamma - \kappa = -\frac{1}{2}\sqrt{3}$의 노름은 $-\frac{3}{4}$입니다. 반면 $\kappa' = 1$이면 $\gamma - \kappa' = -1 + \frac{1}{2}\sqrt{3}$의 노름은 $1 - \frac{3}{4} = \frac{1}{4}$입니다. (1)은 반올림이 주는 $\kappa$의 상한만 말하고, 그 상한이 $1$보다 작으면 (2)에는 충분합니다.
:::

:::check[$d = -1$에서 (2)의 상수 $\frac{15}{16}$을 더 좋게 할 수 있는가?]
있습니다. (1)에 의해 $d = -1$이면 $|\operatorname{Nm}_{-1}(\gamma - \kappa)| \le \frac{1 + 1}{4} = \frac{1}{2}$이므로 나머지는 $2|\operatorname{Nm}_{-1}(r)| \le |\operatorname{Nm}_{-1}(\beta)|$를 만족합니다. (5)에 의해 이것은 [[gaussian-integers-are-euclidean|가우스 정수는 유클리드 정역]]의 (1)의 $2N(r) \le N(\beta)$와 같은 부등식입니다. $\frac{15}{16}$은 아홉 $d$ 가운데 $d = -11$의 상한입니다.
:::
