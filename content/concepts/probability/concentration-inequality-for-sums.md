---
title: 합의 집중 부등식
title_en: A Concentration Inequality for Sums
aliases: [뺀 합의 집중 부등식, concentration inequality for leave-one-out sums]
kind: theorem
field: probability
msc: ["60E15", "60F05"]
level: undergrad
summary: "기댓값이 0 이고 둘째 적률의 합이 1 인 서로 독립인 항의 합에서 항 하나를 뺀 합 Wᵢ 가 구간 [a, b] 에 들 확률은 b − a 와 셋째 적률의 합 β 로 눌린다. β 가 1/8 이하이면 (16/15)(b − a + 2β) 이하이고, 항이 모두 같은 분포를 가지면 β 의 크기와 상관없이 b − a + β 이하이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, linearity-and-order-of-finite-sums, sum-over-a-finite-set, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, independence-of-grouped-variables, expectation, expectation-from-distribution, linearity-of-expectation, expectation-of-product-of-independent, variance, variance-of-a-sum, leave-one-out-identity]
proof: full
sources:
  - ref: barbour-chen-stein-magic-method
    loc: "6 The concentration inequality approach, 번호 없는 Lemma 와 그 증명, 식 (6.9)–(6.12) p.12–13; 같은 절 끝의 Chen (1986) 에 관한 문단 p.13"
    checked: original
    note: "출처의 Lemma 는 같은 분포를 갖는 항에서 a < b 일 때 P(a ≤ Wₙ₋₁ ≤ b) ≤ b − a + 2β/√n 이다. 출처의 β 는 n^{3/2}E|X₁|³ 이므로 출처의 β/√n 이 이 항목의 β 이고, (2)의 오른쪽 b − a + β 는 출처의 것보다 β 만큼 작다. 꺾인 함수 (6.10)을 스타인의 등식에 넣는 길은 같다. 출처는 함수 K(t) 의 적분으로 |t| ≤ β/√n 인 부분이 1/2 이상임을 보이고, 이 항목은 적분 대신 κⱼ = |ξⱼ|min{δ, |ξⱼ|} 의 기댓값을 쓰며 δ 를 β/2 로 잡는다. 분포가 서로 다른 항의 (1)은 이 증명을 고쳐 쓴 것으로, 뺀 합 Wᵢ 자신에 등식을 쓰고 κⱼ 들의 합의 분산을 어림한다. 출처는 집중 부등식의 생각이 Chen (1986) 에서 독립이고 같은 분포를 갖는 경우 너머로 넓혀졌다고 적고, 국소적으로만 종속이고 분포가 같지 않아도 되는 확률변수에서 구간의 끝도 확률변수인 집중 부등식을 증명할 수 있으며 이것이 베리–에센 정리를 넓힌다고 설명한다."
  - ref: vershynin-berry-esseen
    loc: "10 Preparing the induction, Lemma 10.2 의 증명 p.15"
    checked: original
    note: "출처는 Sₙ₋₁ 이 길이 ε 인 구간에 들 확률을 항이 하나 적은 합의 베리–에센 오차 δₙ₋₁ 로 누르고 n 에 대한 귀납으로 증명을 닫는다. 이 항목의 집중 부등식은 그 자리에 들어가는 다른 도구이고 귀납을 쓰지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
[[leave-one-out-identity|하나를 뺀 합으로 쓴 항등식]]의 독립 합의 가정을 두고, 자연수 $n$, 확률변수 $\xi_1, \dots, \xi_n$, 수 $\sigma_i$와 $\beta$, 합 $W$와 뺀 합 $W_i$를 그 항목의 것으로 쓴다. 두 실수의 최대와 최소는 [[absolute-value|절댓값]]의 것이고, 같은 분포를 갖는다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. $a \le b$인 실수 $a$, $b$에 대하여 다음이 성립한다.

1. (분포가 달라도 되는 꼴) $\beta \le \frac{1}{8}$이면 $n \ge 2$이고, $1 \le i \le n$인 모든 정수 $i$에서
   $$
   \begin{aligned}
   &P(a \le W_i \le b) \\
   &\quad \le \frac{16}{15}\,(b - a + 2\beta)
   \end{aligned}
   $$
   이다.
2. (같은 분포일 때) $\xi_1, \dots, \xi_n$이 모두 같은 분포를 가지면, $\beta$의 크기와 상관없이 $1 \le i \le n$인 모든 정수 $i$에서
   $$
   P(a \le W_i \le b) \le b - a + \beta
   $$
   이다.
:::

:::english
Assume the assumptions on the independent sum of the entry on the leave-one-out identity, and let $n$, $\xi_1, \dots, \xi_n$, $\sigma_i$, $\beta$, the sum $W$ and the left-out sums $W_i$ be as there. Maxima and minima of two reals and identical distribution are those of the corresponding entries. For reals $a \le b$ the following hold.

1. (Terms with possibly different distributions) If $\beta \le \frac{1}{8}$, then $n \ge 2$ and for every integer $i$ with $1 \le i \le n$
   $$
   \begin{aligned}
   &P(a \le W_i \le b) \\
   &\quad \le \frac{16}{15}\,(b - a + 2\beta).
   \end{aligned}
   $$
2. (Identically distributed terms) If $\xi_1, \dots, \xi_n$ all have the same distribution, then, whatever the size of $\beta$, for every integer $i$ with $1 \le i \le n$
   $$
   P(a \le W_i \le b) \le b - a + \beta.
   $$
:::

## 직관

합 $W_i$가 짧은 구간에 몰릴 수 없다는 말입니다. 구간의 길이가 $0$이어도 오른쪽은 $0$이 아닙니다. 이산 확률변수는 값 하나를 양의 확률로 가지므로 그럴 수밖에 없고, 그 몫을 $\beta$가 맡습니다.

증명은 스타인의 방법을 다시 한 번 씁니다. $[a, b]$를 조금 넓힌 구간에서 기울기가 $1$이고 그 밖에서는 상수인 함수 $q$를 잡습니다. $\mathbb{E}(W_iq(W_i))$를 두 가지로 봅니다. 한편으로 $q$의 값이 작으므로 이 기댓값은 $(b - a)/2$에 조금 더한 것 이하입니다. 다른 한편으로 이 기댓값을 항마다 떼어 내면, $W_i$가 $[a, b]$ 안에 있을 때마다 $\xi_j$의 움직임이 $q$의 값을 바꾸어 양의 몫을 보탭니다. 그래서 $W_i$가 $[a, b]$에 자주 들면 기댓값이 커집니다. 두 어림을 견주면 들 확률이 눌립니다.

항 하나가 보태는 몫은 $\xi_j^2$이 아니라 $\kappa_j = |\xi_j|\min\{\delta, |\xi_j|\}$입니다. $\xi_j$가 크면 $W_i$가 기울기 $1$인 곳을 벗어나기 때문입니다. $\delta = \beta/2$로 두면 이렇게 잘라도 모두 더한 기댓값이 $1/2$ 이상 남습니다.

(1)과 (2)는 이 몫을 확률과 떼어 놓는 방법이 다릅니다. (2)에서는 $W$ 전체에 등식을 쓰면 $\kappa_j$와 $W_j$가 독립이어서 바로 곱으로 나뉘지만, $j$마다 다른 $W_j$가 나옵니다. 분포가 같으면 이 확률들이 모두 같으므로 문제가 없습니다. (1)에서는 $W_j$들을 하나로 묶을 수 없어 $W_i$ 자신에 등식을 씁니다. 그러면 $\kappa_j$와 $W_i$가 독립이 아니게 되므로, $\kappa_j$들의 합이 그 평균에서 멀리 벗어나지 않는다는 것을 분산으로 보입니다.

## 증명

:::idea
$[a - \delta, b + \delta]$에서 기울기 $1$이고 밖에서 상수인 함수 $q$를 하나를 뺀 합의 등식에 넣는다. $W_i$가 $[a, b]$에 드는 결과에서 $j$번째 항은 $|\xi_j|\min\{\delta, |\xi_j|\}$ 이상이다. 이것들의 기댓값의 합이 상수보다 크고 분산이 작다는 것으로 확률을 떼어 낸다.
:::

:::hint
실수 $w$, $y$에서 $y(q(w + y) - q(w))$의 부호는 무엇입니까? $w \in [a, b]$이면 얼마 이상입니까?
:::

:::hint
$t \ge 0$이면 $\min\{\delta, t\} \ge t - \frac{t^2}{4\delta}$입니다. $t > \delta$일 때 차를 완전제곱으로 적어 보세요.
:::

:::hint
(1)에서 $K = \sum_{j \ne i}\kappa_j$, $\theta = \mathbb{E}(K)$로 두면, 사건 $A = \{a \le W_i \le b\}$에 대하여 $\chi_AK \ge \theta\chi_A - |K - \theta|$입니다. $\mathbb{E}(|K - \theta|)$는 $K$의 표준편차로 누릅니다.
:::

:::proof
[[leave-one-out-identity|하나를 뺀 합으로 쓴 항등식]]의 번호를 "항등식의 (3)"처럼 쓴다. $\delta = \beta/2$로 둔다. 항등식의 (2)에 의해 $\delta > 0$이다.

**꺾인 함수.** 실수 $w$에서
$$
\begin{aligned}
q(w) &= \min\{\max\{w, a - \delta\}, b + \delta\} \\
&\qquad - \frac{a + b}{2}
\end{aligned}
$$
로 둔다. $q$는 $w \le a - \delta$에서 $-\bigl(\frac{b-a}{2} + \delta\bigr)$, $a - \delta \le w \le b + \delta$에서 $w - \frac{a+b}{2}$, $b + \delta \le w$에서 $\frac{b-a}{2} + \delta$이다. 따라서 $w \le w'$이면 $q(w) \le q(w')$이고, 모든 $w$에서
$$
|q(w)| \le \frac{b - a}{2} + \delta
$$
이다.

**(가) 한 항의 몫.** 모든 실수 $w$, $y$에서 $y(q(w + y) - q(w)) \ge 0$이고, $a \le w \le b$이면
$$
\begin{aligned}
&y\,(q(w + y) - q(w)) \\
&\quad \ge |y|\min\{\delta, |y|\}
\end{aligned}
$$
임을 보인다. $y = 0$이면 두 부등식의 양쪽이 $0$이다. $y \ne 0$이면 $q(w + y) - q(w)$는 $0$이거나 $y$와 부호가 같으므로 첫째가 성립한다. $a \le w \le b$라 하고 $r = \min\{\delta, |y|\}$로 두자. $y > 0$이면 $w \le w + r \le b + \delta$이고 $w + r \le w + y$이므로
$$
q(w + y) \ge q(w + r) = q(w) + r
$$
이다. $y < 0$이면 $a - \delta \le w - r \le w$이고 $w + y \le w - r$이므로
$$
q(w + y) \le q(w - r) = q(w) - r
$$
이다. 앞의 것에는 $y > 0$을, 뒤의 것에는 $y < 0$을 곱하면 둘째 부등식이다.

**(나) 자른 둘째 적률.** 확률변수 $\kappa_j = |\xi_j|\min\{\delta, |\xi_j|\}$를 생각한다. $0 \le \kappa_j \le \delta|\xi_j|$이므로 기댓값이 있다. $t \ge 0$이면
$$
\min\{\delta, t\} \ge t - \frac{t^2}{4\delta}
$$
이다. $t \le \delta$이면 왼쪽이 $t$여서 성립하고, $t > \delta$이면 왼쪽에서 오른쪽을 뺀 것이
$$
\delta - t + \frac{t^2}{4\delta} = \frac{(t - 2\delta)^2}{4\delta} \ge 0
$$
이다. $t = |\xi_j|$로 두고 $|\xi_j|$를 곱하면 $\kappa_j \ge \xi_j^2 - \frac{|\xi_j|^3}{4\delta}$이다. 기댓값을 취해 더하면 $\sum_j \mathbb{E}(\xi_j^2) = 1$과 $\delta = \beta/2$에 의해
$$
\sum_{j=1}^{n} \mathbb{E}(\kappa_j) \ge 1 - \frac{\beta}{4\delta} = \frac{1}{2}
$$
이다.

**1의 증명.** $\beta \le \frac18$이라 하자. $n = 1$이면 항등식의 (2)에 의해 $\beta \ge 1$이므로 $n \ge 2$이다. $i$를 고정하고
$$
\begin{gathered}
A = \{a \le W_i \le b\}, \\
K = \sum_{j \ne i}\kappa_j, \qquad \theta = \mathbb{E}(K)
\end{gathered}
$$
로 둔다. 합은 $\{1, \dots, n\} - \{i\}$ 위의 합이다.

*$\theta$의 아래 어림.* 항등식의 (2)에 의해 $\sigma_i^3 \le \mathbb{E}(|\xi_i|^3) \le \beta \le \frac18$이므로 $\sigma_i \le \frac12$이고
$$
\begin{aligned}
\mathbb{E}(\kappa_i) &\le \delta\,\mathbb{E}(|\xi_i|) \le \delta\,\sigma_i \\
&\le \frac{\beta}{4} \le \frac{1}{32}
\end{aligned}
$$
이다. (나)에 의해 $\theta \ge \frac12 - \frac{1}{32} = \frac{15}{32}$이다.

*등식 쓰기.* $q$의 값은 유계이므로 항등식의 (3)의 (ii)를 $f = q$에 쓰면
$$
\begin{aligned}
&\mathbb{E}(W_iq(W_i)) \\
&= \sum_{j \ne i}\mathbb{E}\bigl(\xi_j(q(W_i) - q(W_i - \xi_j))\bigr)
\end{aligned}
$$
이다. 결과 $\omega$마다 (가)를 $w = W_i(\omega)$, $y = -\xi_j(\omega)$에 쓰면
$$
\begin{aligned}
&\xi_j\,(q(W_i) - q(W_i - \xi_j)) \\
&= (-\xi_j)\,(q(W_i - \xi_j) - q(W_i)) \\
&\ge \chi_A\,\kappa_j
\end{aligned}
$$
이다. $A$ 밖에서는 (가)의 첫째 부등식, $A$에서는 둘째 부등식이다. 더하면
$$
\mathbb{E}(W_iq(W_i)) \ge \mathbb{E}(\chi_AK)
$$
이다.

*$K$의 분산.* $\kappa_1, \dots, \kappa_n$ 가운데 $\kappa_i$를 상수 $0$으로 바꾼 열은 각 $\xi_j$에 함수 하나씩을 합성한 것이므로 [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 서로 독립이고, 그 합이 $K$이다. $\kappa_j^2 \le \delta^2\xi_j^2$이므로 $\kappa_j$의 분산이 있고, [[variance|분산]]의 (2)에 의해 $\operatorname{Var}(\kappa_j) \le \mathbb{E}(\kappa_j^2) \le \delta^2\sigma_j^2$이다. [[variance-of-a-sum|합의 분산]]의 (3)에 의해
$$
\operatorname{Var}(K) \le \delta^2\sum_{j \ne i}\sigma_j^2 \le \delta^2
$$
이다. 분산의 (2)의 마지막 부등식을 $|K - \theta|$에 쓰면 $\mathbb{E}(|K - \theta|)^2 \le \operatorname{Var}(K)$이므로 $\mathbb{E}(|K - \theta|) \le \delta$이다.

*확률을 떼어 내기.* 모든 결과에서
$$
\chi_AK \ge \theta\,\chi_A - |K - \theta|
$$
이다. $A$에서는 $K \ge \theta - |K - \theta|$이기 때문이고, $A$ 밖에서는 왼쪽이 $0$이고 오른쪽이 $0$ 이하이기 때문이다. 기댓값을 취하면 $\mathbb{E}(\chi_A) = P(A)$이므로
$$
\mathbb{E}(\chi_AK) \ge \theta\,P(A) - \delta
$$
이다.

*위 어림.* $|W_iq(W_i)| \le \bigl(\frac{b-a}{2} + \delta\bigr)|W_i|$이고 항등식의 (1)에 의해 $\mathbb{E}(|W_i|) \le 1$이므로 $\mathbb{E}(W_iq(W_i)) \le \frac{b-a}{2} + \delta$이다. 모으면
$$
\begin{aligned}
\theta\,P(A) &\le \frac{b - a}{2} + 2\delta \\
&= \frac{b - a}{2} + \beta
\end{aligned}
$$
이다. $\theta \ge \frac{15}{32}$이고 $P(A) \ge 0$이므로
$$
\begin{aligned}
P(A) &\le \frac{32}{15}\Bigl(\frac{b - a}{2} + \beta\Bigr) \\
&= \frac{16}{15}\,(b - a + 2\beta)
\end{aligned}
$$
이다.

**2의 증명.** $\xi_1, \dots, \xi_n$이 모두 같은 분포를 갖는다고 하자. $n = 1$이면 항등식의 (2)에 의해 $\beta \ge 1$이므로 오른쪽이 $1$ 이상이고 부등식이 성립한다. $n \ge 2$라 하자.

*뺀 합의 분포는 모두 같다.* $1 \le j \le n$이라 하자. $\{1, \dots, n - 1\}$에서 $\{1, \dots, n\} - \{j\}$로의 전단사 $\tau_j$를, $k < j$이면 $\tau_j(k) = k$, $k \ge j$이면 $\tau_j(k) = k + 1$로 정한다. [[independence-of-grouped-variables|나누어 묶은 확률변수의 독립]]의 (4)에 의해 $\xi_{\tau_j(1)}, \dots, \xi_{\tau_j(n-1)}$은 서로 독립이고, 모두 $\xi_1$의 분포를 따른다. 독립인 확률변수의 (6)의 (ii)에 의해 그 결합 함수는 $j$에 따라 달라지지 않는 곱 확률공간을 따른다. $W_j$는 이 결합 함수에 "값을 모두 더하는 함수"를 합성한 것이므로, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)의 (ii)와 (6)에 의해 $W_1, \dots, W_n$은 모두 같은 분포를 갖는다. 따라서 (5)의 (i)에 의해 $P(a \le W_j \le b)$는 $j$에 따라 달라지지 않는다. 이 수를 $p$라 하자.

*등식 쓰기.* 항등식의 (3)의 (i)을 $f = q$에 쓴다. 결과마다 (가)를 $w = W_j(\omega)$, $y = \xi_j(\omega)$에 쓰면, $A_j = \{a \le W_j \le b\}$로 둘 때
$$
\begin{aligned}
&\mathbb{E}(Wq(W)) \\
&= \sum_{j=1}^{n}\mathbb{E}\bigl(\xi_j(q(W_j + \xi_j) - q(W_j))\bigr) \\
&\ge \sum_{j=1}^{n}\mathbb{E}(\chi_{A_j}\kappa_j)
\end{aligned}
$$
이다. $\chi_{A_j}$는 $W_j$의 함수이고 $\kappa_j$는 $\xi_j$의 함수이며 $W_j$와 $\xi_j$는 독립이므로, [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (2)와 (나)에 의해
$$
\begin{aligned}
\sum_{j=1}^{n}\mathbb{E}(\chi_{A_j}\kappa_j) &= \sum_{j=1}^{n}P(A_j)\,\mathbb{E}(\kappa_j) \\
&= p\sum_{j=1}^{n}\mathbb{E}(\kappa_j) \ge \frac{p}{2}
\end{aligned}
$$
이다. 한편 $\mathbb{E}(|W|) \le 1$이므로 $\mathbb{E}(Wq(W)) \le \frac{b-a}{2} + \delta = \frac{b-a}{2} + \frac{\beta}{2}$이다. 두 어림에서 $p \le b - a + \beta$이다.
:::

## 예시와 반례

:::example[공정한 부호의 합이 값 하나를 가질 확률]
$n = 101$이고 $\xi_i$가 서로 독립인 공정한 부호를 $\sqrt{101}$로 나눈 것이면 $\beta = 1/\sqrt{101}$이고 약 $0.0995$입니다. $a = b = 0$으로 두면 (2)는 $P(W_i = 0) \le \beta$라고 말합니다. $W_i = 0$은 공정한 부호 $100$개의 합이 $0$이라는 것이고, 그 확률은 $C(100, 50)/2^{100}$으로 약 $0.0796$입니다. 이 예에서 (2)의 어림은 실제 값의 $1.3$배가 안 됩니다. (1)도 쓸 수 있지만 오른쪽은 약 $0.212$입니다.
:::

:::example[항이 하나뿐일 때 등호]
$n = 1$이고 $\xi_1$이 공정한 부호이면 $W_1 = 0$이고 $\beta = 1$입니다. $a = b = 0$에서 (2)의 양쪽은 모두 $1$이어서 등호가 성립합니다. (1)은 $\beta \le \frac18$을 가정하므로 이 경우에 대해 아무 말도 하지 않습니다.
:::

:::counterexample[둘째 적률의 합이 0 인 경우]
모든 $\xi_i$가 상수 $0$이면 서로 독립이고 기댓값이 $0$이며 셋째 적률의 합도 $0$입니다. 그런데 $W_i = 0$이므로 $P(0 \le W_i \le 0) = 1$이고, (1)과 (2)의 오른쪽은 $a = b = 0$에서 $0$입니다. 둘째 적률의 합이 $1$이라는 가정이 합을 퍼뜨립니다. 증명에서는 (나)에서 $\sum_j\mathbb{E}(\kappa_j) \ge \frac12$을 얻는 데 쓰였습니다.
:::

## 확인 질문

:::check[β 가 1/2 이면 (1)의 부등식은 어떤 말이 되는가?]
$\frac{16}{15}(b - a + 1)$은 $1$보다 크므로 부등식은 확률이 $1$ 이하라는 말보다 약합니다. $\beta \ge \frac{15}{32}$이면 늘 그렇습니다. $\frac18 < \beta < \frac{15}{32}$인 경우는 이 증명이 다루지 않습니다. $\theta$의 아래 어림에서 $\beta \le \frac18$을 썼기 때문입니다.
:::

:::check[(1)의 증명에서 κᵢ 를 빼지 않고 κ₁ + ⋯ + κₙ 을 쓰면 안 되는가?]
안 됩니다. $W_i$에는 $\xi_i$가 들어 있지 않으므로 $\mathbb{E}(W_iq(W_i))$를 떼어 낸 합에도 $j = i$인 항이 없습니다. 그래서 $\mathbb{E}(\kappa_i)$만큼 줄어든 $\theta$가 나오고, 줄어든 몫이 작다는 것을 보이려고 $\sigma_i \le \frac12$이 필요합니다.
:::
