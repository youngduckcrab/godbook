---
title: 페케테의 보조정리
title_en: Fekete's Lemma
aliases: [준가법 수열, 초가법 수열, 페케테 보조정리, Fekete lemma, subadditive sequence, superadditive sequence, subadditive lemma]
kind: lemma
field: real-analysis
msc: ["40A05", "37A35"]
level: undergrad
summary: 모든 m, n 에서 m+n 번째 항이 m 번째 항과 n 번째 항의 합 이하인 수열을 준가법 수열이라 한다. 준가법 수열의 항을 번호로 나눈 비는 아래로 유계이면 하한으로 수렴하고, 그렇지 않으면 음의 무한대로 발산한다.
requires: [sequence, limit-of-sequence, limit-is-unique, limit-of-sum-and-product, basic-limits, squeeze-lemma, sequence-diverges-to-infinity, upper-bound-and-supremum, infimum-exists, maximum-of-finite-set, absolute-value, archimedean-property, division-theorem, mathematical-induction, order-properties-of-reals, square-root-exists, natural-logarithm, laws-of-logarithm, power-of-a-real-number]
proof: full
sources:
  - ref: afp-ergodic-theory
    loc: "Fekete.thy, subadditive :24, subadditive_un_le_nu1 :37, eventually_subadditive_ineq :80, subadditive_converges_bounded :195, subadditive_converges_bounded'' :203, subadditive_converges_unbounded :239, superadditive_converges_bounded'' :264, submultiplicative_converges :359"
    checked: original
    note: ":24 가 준가법의 정의이고(출처의 번호는 0 부터이다), :37 이 (1)의 aₙ ≤ n a₁ 이며, :80 이 번호를 한 수로 나눈 나머지를 써서 비를 어림하는 (1)에 해당한다. 출처는 나머지를 n 이상 2n 미만으로 잡고 오차를 3C/m 으로 적으며, 이 항목은 나머지를 1 이상 m 이하로 잡는다. :195 와 :239 가 (2)와 (3), :203 이 (2)의 마지막 부등식, :264 가 (4)의 유계인 경우이다. :359 는 값이 0 이상이고 u(m+n) ≤ u(m)u(n) 인 수열의 n 제곱근의 극한으로, 예시 '1이 잇달아 나오지 않는 낱말'의 개수 Wₙ 이 이런 수열이다."
  - ref: mathlib4-ergodic-theory
    loc: "Analysis/Subadditive.lean, Submultiplicative.tendsto_lim :89, Subadditive.apply_mul_add_le :115, eventually_div_lt_of_div_lt :128, tendsto_lim :155"
    checked: original
    note: ":155 가 (2)이다. :115 가 (1)의 첫 부등식에 해당하고, :128 은 비 하나가 L 보다 작으면 어떤 번호부터 모든 비가 L 보다 작다는 것이다. :89 는 u(m+n) ≤ u(m)u(n) 인 수열의 판이고, 예시 '1이 잇달아 나오지 않는 낱말'의 개수 Wₙ 이 이런 수열이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "Lemma 12.11 과 Exercise 12.12 (p.120)"
    checked: original
    note: "출처는 값이 0 이상인 준가법 수열에 대해 (2)를 적고 증명을 연습문제로 남긴다. 분할의 엔트로피의 극한이 있다는 것을 보이는 데 쓴다."
  - ref: shi-ergodic-theory-notes
    loc: "Week 10: Lemma 10.1 과 그 뒤의 정의 (p.18), Week 11: Definition 11.2 의 뒤 (p.20)"
    checked: original
    note: "분할의 엔트로피와 열린 덮개의 개수의 로그가 준가법이라는 것에서 n 으로 나눈 극한을 정한다. 극한이 있다는 이 보조정리의 진술과 증명은 따로 적지 않고 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수열과 기호 $\lim_{n \to \infty}$는 [[sequence|수열]]과 [[limit-is-unique|극한의 유일성]]의 것이고, 하한 $\inf$, 상한 $\sup$, 위로·아래로 유계는 [[upper-bound-and-supremum|상계와 상한]], $\infty$나 $-\infty$로 발산한다는 말은 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 것이다. $m$, $n$은 자연수이다.

**준가법 수열.** 실수열 $(a_n)$이 **준가법**(subadditive)인 것은 정확히 모든 자연수 $m$, $n$에서
$$
a_{m+n} \le a_m + a_n
$$
일 때이다. 모든 자연수 $m$, $n$에서 $a_{m+n} \ge a_m + a_n$이면 **초가법**(superadditive)이라 한다.

$(a_n)$이 준가법이라 하자. 다음이 성립한다.

1. (나머지를 쓰는 어림) $q \ge 0$이 정수이고 $r$이 자연수이면 $a_{qm+r} \le q\,a_m + a_r$이다. 특히 $a_n \le n a_1$이다. $C_m = \max\{|a_1|, \dots, |a_m|\}$으로 두면 모든 자연수 $m$, $n$에서
   $$
   \frac{a_n}{n} \le \frac{a_m}{m} + \frac{2 C_m}{n}
   $$
   이다.
2. (페케테의 보조정리) 집합 $\{\frac{a_n}{n} : n \in \mathbb{N}\}$이 아래로 유계라 하자. 모든 $n$에서 $a_n \ge 0$이면 이 가정이 성립한다. 이때 $n$번째 항이 $\frac{a_n}{n}$인 수열은 수렴하고
   $$
   \lim_{n \to \infty} \frac{a_n}{n} = \inf\Bigl\{\frac{a_n}{n} : n \in \mathbb{N}\Bigr\}
   $$
   이다. 따라서 이 극한을 $L$이라 하면 모든 자연수 $n$에서 $nL \le a_n$이다.
3. (아래로 유계가 아닌 경우) 집합 $\{\frac{a_n}{n} : n \in \mathbb{N}\}$이 아래로 유계가 아니면 $n$번째 항이 $\frac{a_n}{n}$인 수열은 $-\infty$로 발산한다.
4. (초가법인 경우) $(b_n)$이 초가법이면, $\{\frac{b_n}{n} : n \in \mathbb{N}\}$이 위로 유계일 때 $\lim_{n \to \infty} \frac{b_n}{n} = \sup\{\frac{b_n}{n} : n \in \mathbb{N}\}$이고, 위로 유계가 아닐 때 $n$번째 항이 $\frac{b_n}{n}$인 수열은 $\infty$로 발산한다.
:::

:::english
Sequences and the symbol $\lim_{n \to \infty}$, the infimum $\inf$ and supremum $\sup$, bounded above and below, and divergence to $\infty$ or $-\infty$ are as in the corresponding entries. Here $m$ and $n$ are natural numbers.

**Subadditive sequences.** A real sequence $(a_n)$ is **subadditive** if and only if
$$
a_{m+n} \le a_m + a_n
$$
for all natural numbers $m$, $n$. If $a_{m+n} \ge a_m + a_n$ for all natural numbers $m$, $n$, it is called **superadditive**.

Let $(a_n)$ be subadditive. Then the following hold.

1. (Estimate using remainders) If $q \ge 0$ is an integer and $r$ is a natural number, then $a_{qm+r} \le q\,a_m + a_r$. In particular $a_n \le n a_1$. If $C_m = \max\{|a_1|, \dots, |a_m|\}$, then for all natural numbers $m$, $n$
   $$
   \frac{a_n}{n} \le \frac{a_m}{m} + \frac{2 C_m}{n} .
   $$
2. (Fekete's lemma) Suppose that the set $\{\frac{a_n}{n} : n \in \mathbb{N}\}$ is bounded below. This assumption holds if $a_n \ge 0$ for all $n$. Then the sequence whose $n$th term is $\frac{a_n}{n}$ converges, and
   $$
   \lim_{n \to \infty} \frac{a_n}{n} = \inf\Bigl\{\frac{a_n}{n} : n \in \mathbb{N}\Bigr\} .
   $$
   Hence, writing $L$ for this limit, $nL \le a_n$ for every natural number $n$.
3. (Not bounded below) If the set $\{\frac{a_n}{n} : n \in \mathbb{N}\}$ is not bounded below, then the sequence whose $n$th term is $\frac{a_n}{n}$ diverges to $-\infty$.
4. (Superadditive case) If $(b_n)$ is superadditive, then $\lim_{n \to \infty} \frac{b_n}{n} = \sup\{\frac{b_n}{n} : n \in \mathbb{N}\}$ when $\{\frac{b_n}{n} : n \in \mathbb{N}\}$ is bounded above, and the sequence whose $n$th term is $\frac{b_n}{n}$ diverges to $\infty$ when it is not bounded above.
:::

## 직관

$a_n$을 어떤 일을 $n$번 하는 비용이라 합시다. 준가법이라는 것은 묶어서 하는 비용이 나누어 하는 비용의 합보다 비싸지 않다는 뜻입니다. $\frac{a_n}{n}$은 한 번당 비용입니다.

어떤 묶음 $m$에서 한 번당 비용이 싸다면, 큰 $n$은 $m$짜리 묶음 여러 개와 $m$ 이하의 나머지로 쪼갤 수 있습니다. 나머지의 비용은 $n$이 커질수록 한 번당으로는 보이지 않게 됩니다. 그래서 $n$이 충분히 크면 한 번당 비용은 $\frac{a_m}{m}$보다 거의 비싸지 않습니다. 모든 $m$에서 그러하므로 극한은 하한일 수밖에 없습니다.

한 번당 비용이 $n$마다 줄어든다는 말은 아닙니다. 중간에 오르내릴 수 있지만 결국 가장 싼 값으로 다가갑니다.

## 증명

:::idea
$n$을 $m$으로 나누어 $n = qm + r$, $1 \le r \le m$으로 쓰고 준가법성을 되풀이해 쓴다. $a_n \le q a_m + a_r$를 $n$으로 나누면 (1)이 나온다. (2)와 (3)은 $\frac{a_m}{m}$이 하한에 가깝거나 아주 작은 $m$ 하나를 고정하고 $n$을 크게 한다. (4)는 $a_n = -b_n$으로 (2)와 (3)에 돌린다.
:::

:::hint
$n - 1$을 $m$으로 나눈 몫과 나머지를 쓰면 나머지가 $1$ 이상 $m$ 이하인 꼴을 얻는다.
:::

:::hint
$q a_m = \frac{n - r}{m} a_m$이고 $\frac{r}{m} \le 1$이다.
:::

:::proof
**(1).** $m$과 $r$을 고정하고 $q$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $q = 0$이면 양변이 $a_r$이다. $q$에서 성립하면
$$
\begin{aligned}
a_{(q+1)m+r} &\le a_m + a_{qm+r} \\
&\le (q + 1)\,a_m + a_r
\end{aligned}
$$
이다. $m = r = 1$, $q = n - 1$로 두면 $a_n \le n a_1$이다.

마지막 부등식을 보이자. $n - 1$은 $0$ 이상이므로 [[division-theorem|나눗셈 정리]]에 의해 $n - 1 = qm + s$, $0 \le s < m$인 정수 $q$, $s$가 있다. $q \ge 0$이다. $q \le -1$이면 $qm + s \le -m + s < 0$이기 때문이다. $r = s + 1$로 두면 $n = qm + r$이고 $1 \le r \le m$이다. $q = \frac{n - r}{m}$이므로
$$
\begin{aligned}
a_n &\le \frac{n - r}{m} a_m + a_r \\
&= \frac{n}{m} a_m - \frac{r}{m} a_m + a_r \\
&\le \frac{n}{m} a_m + 2 C_m
\end{aligned}
$$
이다. $0 < \frac{r}{m} \le 1$이고 $|a_m|$과 $|a_r|$가 $C_m$ 이하이기 때문이다. 양변을 $n$으로 나눈다.

**(2).** 모든 $a_n$이 $0$ 이상이면 $0$이 하계이다. $L$을 그 집합의 하한이라 하자([[infimum-exists|하한의 존재]]의 (4)). 모든 $n$에서 $L \le \frac{a_n}{n}$이고, 이것이 마지막 부등식 $nL \le a_n$이다. $\varepsilon > 0$이라 하자. $L + \frac{\varepsilon}{2}$은 하계가 아니므로 $\frac{a_m}{m} < L + \frac{\varepsilon}{2}$인 자연수 $m$이 있다. $\frac{2 C_m}{N} < \frac{\varepsilon}{2}$인 자연수 $N$을 잡으면([[archimedean-property|아르키메데스 성질]]의 (2)) $n \ge N$인 모든 $n$에서 (1)에 의해
$$
L \le \frac{a_n}{n} < L + \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = L + \varepsilon
$$
이다.

**(3).** $K$를 실수라 하자. $K - 1$은 하계가 아니므로 $\frac{a_m}{m} < K - 1$인 자연수 $m$이 있다. $\frac{2 C_m}{N} \le 1$인 자연수 $N$을 잡으면 $n \ge N$인 모든 $n$에서 (1)에 의해 $\frac{a_n}{n} < K$이다.

**(4).** $a_n = -b_n$으로 두면 $(a_n)$은 준가법이다. $\{\frac{b_n}{n}\}$이 위로 유계인 것은 $\{\frac{a_n}{n}\}$이 아래로 유계인 것과 같고, 그때 앞 집합의 상한은 뒤 집합의 하한에 $-1$을 곱한 수이다(하한의 존재의 (1), (3)). 부호를 바꾸면 (2)에서 첫째 경우가, (3)에서 둘째 경우가 나온다([[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (1)).
:::

## 예시와 반례

:::example[하한이 값으로 나오지 않는 경우]
$a_n = \sqrt{n}$은 준가법입니다. $(\sqrt{m} + \sqrt{n})^2 = m + n + 2\sqrt{mn} \ge m + n$이기 때문입니다. $\frac{a_n}{n} = \frac{1}{\sqrt{n}}$은 하한 $0$으로 수렴하지만 어떤 $n$에서도 $0$이 아닙니다. (2)의 $nL \le a_n$은 여기서 $0 \le \sqrt{n}$이라는 말이고, 등호는 한 번도 성립하지 않습니다.
:::

:::example[1이 잇달아 나오지 않는 낱말]
글자 $1$과 $2$로 만든 길이 $n$인 낱말 가운데 $1$이 잇달아 나오지 않는 것의 개수를 $W_n$이라 합시다. 길이 $m + n$인 그런 낱말을 앞의 $m$자와 뒤의 $n$자로 자르면 둘 다 그런 낱말이고, 두 조각이 원래 낱말을 정합니다. 그래서 $W_{m+n} \le W_m W_n$이고 $a_n = \ln W_n$은 $0$ 이상인 준가법 수열입니다. (2)에 의해 $\frac{1}{n} \ln W_n$은 수렴합니다.

처음 네 값은 $W_n = 2, 3, 5, 8$이고 $\frac{1}{n} \ln W_n$은 차례로 약 $0.693$, $0.549$, $0.536$, $0.520$입니다. 극한은 이 수들보다 크지 않습니다. 이 경우에는 극한도 구할 수 있습니다. 마지막 글자가 $2$인 것과 마지막 두 글자가 $21$인 것으로 나누면 $W_{n+2} = W_{n+1} + W_n$입니다. $\varphi = \frac{1 + \sqrt{5}}{2}$는 $\varphi^2 = \varphi + 1$을 만족하므로 귀납법으로 $\varphi^n \le W_n \le \varphi^{n+1}$을 얻고, 따라서 극한은 $\ln \varphi$, 약 $0.481$입니다.
:::

:::example[비가 오르내리는 준가법 수열]
$n$이 홀수이면 $a_n = n + 1$, 짝수이면 $a_n = n$이라 합시다. $m + n$이 홀수이면 $m$과 $n$ 가운데 하나가 홀수이므로 $a_{m+n} = m + n + 1 = a_m + a_n$이고, $m + n$이 짝수이면 $a_{m+n} = m + n \le a_m + a_n$입니다. 곧 준가법입니다. 비 $\frac{a_n}{n}$은 $2, 1, \frac{4}{3}, 1, \frac{6}{5}, 1, \dots$로 오르내리면서 하한 $1$로 수렴합니다.
:::

:::counterexample[두 배에서만 준가법인 수열]
$n$이 $1, 2, 4, 8, \dots$ 가운데 하나이면 $a_n = n$, 아니면 $a_n = 0$이라 합시다. $n$과 $2n$은 함께 이 목록에 들거나 함께 들지 않으므로 모든 $n$에서 $a_{2n} = 2a_n$입니다. 그러나 비 $\frac{a_n}{n}$은 $1$과 $0$을 끝없이 오가므로 수렴하지 않습니다. $a_4 = 4$이고 $a_3 + a_1 = 1$이므로 준가법이 아닙니다. $m = n$일 때의 부등식만으로는 모자랍니다.
:::

:::counterexample[비가 아래로 유계가 아닌 경우]
$a_n = -n^2$은 $-(m + n)^2 \le -m^2 - n^2$이므로 준가법입니다. 비는 $\frac{a_n}{n} = -n$이고 $-\infty$로 발산합니다. (2)의 극한은 없고 (3)의 경우입니다.
:::

## 확인 질문

:::check[$(a_n)$이 준가법이고 $\frac{a_5}{5} = 0.3$이면 $\lim_{n \to \infty} \frac{a_n}{n}$에 대해 무엇을 알 수 있는가?]
비가 아래로 유계이면 극한이 있고 $0.3$ 이하입니다. 극한이 하한이기 때문입니다. 항 하나를 계산할 때마다 극한의 위쪽 한계를 하나 얻습니다. 아래쪽 한계는 항 하나만으로는 얻지 못합니다.
:::

:::check[준가법이면서 초가법인 수열은 어떤 수열인가?]
$a_n = n a_1$인 수열입니다. (1)에 의해 $a_n \le n a_1$이고, $-a_n$도 준가법이므로 $-a_n \le -n a_1$입니다. 거꾸로 이런 수열은 두 조건을 등식으로 만족합니다.
:::
