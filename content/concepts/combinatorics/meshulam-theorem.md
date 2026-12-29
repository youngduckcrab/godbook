---
title: 메슐럼의 정리
title_en: Meshulam's Theorem
aliases: [캡 집합의 푸리에 상한, 유한체 위의 로스 정리, Meshulam's bound, Roth's theorem in finite vector spaces]
kind: theorem
field: combinatorics
msc: ["11B30", "11B25", "43A25"]
level: undergrad
summary: 세 원소의 체 위의 n 차원 공간에서 세 항 등차수열이 없는 집합의 원소는 많아야 2·3ⁿ/n 개이다. 자명하지 않은 푸리에 계수를 한 차원 낮은 공간의 최댓값으로 눌러 차원에 관한 점화 부등식을 얻고, 그것을 귀납법으로 푼다.
requires: [three-term-progression-free-sets, fourier-transform-on-finite-abelian-group, counting-solutions-with-fourier-transform, field, vector-space-over-a-field, number-of-elements-of-finite-vector-space, linear-maps-over-a-field, roots-of-unity, sum-over-a-finite-set, counting-by-fibres, complex-finite-sum, modulus-of-complex-number, finite-integral-domain-is-a-field, mathematical-induction]
proof: full
sources:
  - ref: green-finite-field-models
    loc: "4. Roth's Theorem and the iteration method, Theorem 4.1, Lemma 4.2 와 그 증명, pp. 6–7; 3. Uniformity, Lemma 3.4, pp. 5–6"
    checked: original
    note: "Theorem 4.1 은 상수를 밝히지 않은 어림이고, 큰 푸리에 계수가 있으면 어떤 초평면의 평행이동에서 밀도가 늘어난다는 것을 되풀이해 증명한다. 여기서는 밀도를 되풀이해 늘리는 대신 차원 n 과 n − 1 의 최댓값을 잇는 부등식 (1)을 증명하고 귀납법을 쓴다. (1)과 (2)의 상수 2 는 그 귀납법에서 나온다."
  - ref: zhang-roth-type-theorems
    loc: "3.4. Results in the Model Setting, pp. 5–6"
    checked: original
    note: "원소의 개수가 홀수인 유한 아벨군 G 에서 최댓값이 G 의 원소의 개수의 2 배를 계수로 나눈 것 이하라는 1995 년의 결과로 소개한다. 증명은 싣지 않는다. (2)는 그 부등식에서 G 가 세 원소의 체 위의 n 차원 공간인 경우이다."
  - ref: bajnok-additive-combinatorics-menu
    loc: "Appetizers 의 cap-set 을 다루는 대목, pp. 66–68"
    checked: original
    note: "1차원부터 6차원까지의 정확한 최댓값의 표가 있고 처음 셋은 2, 4, 9 이다. 예시 '2차원과 3차원의 정확한 값'이 구하는 값과 같다. 출처는 3차원의 원소 아홉 개짜리 예를 다른 집합으로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
세 항 등차수열이 없는 집합과 유한 아벨군 $G$에서 그 원소의 개수의 최댓값 $\mathrm{r}_{\mathrm{AP}}(G)$는 [[three-term-progression-free-sets|세 항 등차수열이 없는 집합]]의 것이다. 자연수 $n$에 대하여 $R_n = \mathrm{r}_{\mathrm{AP}}\bigl((\mathbb{Z}_3)^n\bigr)$으로 쓰자.

1. (차원 사이의 부등식) $n \ge 2$이면
   $$
   \frac{R_n^2}{3^n} + R_n \le 3R_{n-1} + 1
   $$
   이다.
2. (메슐럼의 정리) $n$이 자연수이고 $A \subseteq (\mathbb{Z}_3)^n$에 세 항 등차수열이 없으면
   $$
   |A| \le \frac{2 \cdot 3^n}{n}
   $$
   이다.
:::

:::english
For a positive integer $n$ write $R_n = \mathrm{r}_{\mathrm{AP}}\bigl((\mathbb{Z}_3)^n\bigr)$ for the largest size of a subset of $(\mathbb{Z}_3)^n$ without three-term arithmetic progressions.

1. (Comparison of dimensions) If $n \ge 2$, then
   $$
   \frac{R_n^2}{3^n} + R_n \le 3R_{n-1} + 1.
   $$
2. (Meshulam's theorem) If $n$ is a positive integer and $A \subseteq (\mathbb{Z}_3)^n$ contains no three-term arithmetic progression, then
   $$
   |A| \le \frac{2 \cdot 3^n}{n}.
   $$
:::

## 직관

$(\mathbb{Z}_3)^n$의 자명하지 않은 지표 하나는 공간을 나란한 초평면 셋으로 나눕니다. 지표의 값은 초평면마다 일정하고, 세 값은 $1$의 세제곱근 $1, \omega_3, \omega_3^2$입니다. 그래서 $A$의 푸리에 계수의 크기는 $A$가 세 초평면에 얼마나 고르지 않게 나뉘었는지를 잽니다.

$A$에 등차수열이 없으면 각 초평면에 놓인 부분에도 없습니다. 초평면은 차원이 하나 낮은 같은 종류의 공간이므로 그 부분의 크기는 $R_{n-1}$을 넘지 못합니다. 세 조각이 모두 $R_{n-1}$ 이하인데 합이 $|A|$이면, $|A|$가 $3R_{n-1}$에 가까울수록 세 조각은 거의 같을 수밖에 없습니다. 곧 $A$가 최댓값에 가까우면 모든 자명하지 않은 계수가 작습니다.

그런데 계수가 모두 작으면 $x + y + z = 0$의 해는 $|A|^3/3^n$에 가까운 만큼 있어야 합니다. 실제로는 자명한 해 $|A|$개뿐입니다. 둘을 함께 만족하려면 $|A|$가 $3R_{n-1}$보다 어느 만큼 작아야 하고, 그 양을 적은 것이 (1)입니다. 차원이 하나 오를 때마다 밀도 $R_n/3^n$이 자기 제곱만큼 줄어들므로, 밀도는 대략 $1/n$의 속도로 작아집니다.

## 증명

:::idea
가장 큰 집합 $A$를 잡고 자명하지 않은 푸리에 계수의 절댓값이 $3R_{n-1} - |A|$ 이하임을 보인다. $1 + \omega_3 + \omega_3^2 = 0$이므로 각 초평면의 원소의 개수를 $R_{n-1}$에서 뺀 수로 바꾸어 써도 계수의 절댓값이 같다.
:::

:::hint
$\psi_r$의 값이 $\omega_3^k$인 점의 집합을 $H_k$라 하면 $\widehat{\chi_A}(\psi_r) = \sum_k |A \cap H_k|\,\omega_3^{-k}$이다. $|A \cap H_k| \le R_{n-1}$을 어떻게 쓸 수 있는가?
:::

:::hint
(2)는 $n = 1, 2$에서 $|A| \le 3^n$이라는 것만으로 성립한다. $n \ge 3$에서는 $R_n > \frac{2 \cdot 3^n}{n}$이라 가정하고 (1)에 넣는다.
:::

:::proof
**(1)** $F = \mathbb{Z}_3$은 체이고([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)), $G = F^n$, $m = R_{n-1}$이라 하자. $A \subseteq G$가 세 항 등차수열이 없고 $|A| = R_n$인 집합이라 하자. 원소가 하나인 집합에는 세 항 등차수열이 없으므로 $|A| \ge 1$이다.

*푸리에 계수.* $r \in G$, $r \ne 0$이라 하고, [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]의 (7)의 지표 $\psi_r$와 $k \in \{0, 1, 2\}$마다 $H_k = \{x \in G : r \cdot x = [k]\}$를 생각하자. 그 (7)의 (ii)에 의해 $|H_k| = 3^{n-1}$이고, $x \in H_k$에서 $\psi_r(x) = \lambda_1([k]) = \omega_3^k$이다. $H_0$은 $x$에 $r \cdot x$를 대응시키는 $F$-선형사상 $G \to F$의 핵이므로 $G$의 부분공간이고, 원소가 $3^{n-1}$개이므로 $n - 1$차원이다([[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (4)). 따라서 덧셈군으로서 $H_0$은 $(\mathbb{Z}_3)^{n-1}$과 동형이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (7)). $x_k \in H_k$를 하나 잡으면 $H_k = x_k + H_0$이다. 세 항 등차수열이 없는 집합의 (4)에 의해
$$
|A \cap H_k| \le \mathrm{r}_{\mathrm{AP}}(H_0) = m
$$
이다. $a_k = |A \cap H_k|$로 쓰면 $a_0 + a_1 + a_2 = |A|$이다([[counting-by-fibres|섬유로 나누어 세기]]의 (2)).

$\widehat{\chi_A}(\psi_r) = \sum_{x \in A} \overline{\psi_r(x)} = \sum_{k=0}^{2} a_k\,\overline{\omega_3^k}$이다. $\sum_{k=0}^{2} \omega_3^k = 0$이므로([[roots-of-unity|1 의 n제곱근]]의 (6)) 켤레를 취해 $m$을 곱한 것도 $0$이고, 따라서
$$
\widehat{\chi_A}(\psi_r) = -\sum_{k=0}^{2} (m - a_k)\,\overline{\omega_3^k}
$$
이다. $m - a_k \ge 0$이고 $|\omega_3^k| = 1$이므로 [[complex-finite-sum|복소수의 유한 합]]의 (7)에 의해
$$
\begin{aligned}
|\widehat{\chi_A}(\psi_r)| &\le \sum_{k=0}^{2} (m - a_k) \\
&= 3m - |A|
\end{aligned}
$$
이다. 특히 $3m - |A| \ge 0$이다. $G$의 지표는 모두 $\psi_r$ 꼴이고 $\psi_0 = u_G$이므로(같은 (7)의 (i)), 이 어림은 $u_G$가 아닌 모든 지표에서 성립한다.

*해의 개수.* 세 항 등차수열이 없는 집합의 (6)과 (5)에 의해, 세 성분이 모두 $A$에 있는 $x + y + z = 0$의 해는 꼭 $|A|$개이다. [[counting-solutions-with-fourier-transform|푸리에 변환으로 일차방정식의 해 세기]]의 (5)를 $c_1 = c_2 = c_3 = 1$과 $A = B = C$에 쓰면
$$
\begin{aligned}
\Bigl| |A| - \frac{|A|^3}{3^n} \Bigr| &\le (3m - |A|)\sqrt{|A|\,|A|} \\
&= (3m - |A|)\,|A|
\end{aligned}
$$
이다. 따라서 $\frac{|A|^3}{3^n} - |A| \le (3m - |A|)\,|A|$이고, $|A| \ge 1$로 나누어 정리하면 $\frac{|A|^2}{3^n} + |A| \le 3m + 1$이다.

**(2)** $R_n \le \frac{2 \cdot 3^n}{n}$을 $n$에 관한 [[mathematical-induction|귀납법]]으로 보인다. $n \le 2$이면 $\frac{2}{n} \ge 1$이므로 $R_n \le 3^n \le \frac{2 \cdot 3^n}{n}$이다.

$n \ge 3$이고 $n - 1$에서 성립하는데 $\alpha = \frac{R_n}{3^n} > \frac{2}{n}$라고 하자. (1)을 $3^n$으로 나누고 귀납 가정 $3R_{n-1} \le \frac{2 \cdot 3^n}{n - 1}$을 쓰면
$$
\begin{aligned}
\frac{4}{n^2} + \frac{2}{n} &< \alpha^2 + \alpha \\
&\le \frac{2}{n - 1} + \frac{1}{3^n}
\end{aligned}
$$
이다. 그런데
$$
\begin{aligned}
&\frac{4}{n^2} + \frac{2}{n} - \frac{2}{n - 1} \\
&\quad = \frac{4(n - 1) - 2n}{n^2(n - 1)} = \frac{2(n - 2)}{n^2(n - 1)}
\end{aligned}
$$
이므로 $2(n - 2) \cdot 3^n < n^2(n - 1)$이다. 한편 $n \ge 3$이면 $n - 1 \le 2(n - 2)$이고, $n^2 \le 3^n$이다. 뒤의 부등식은 $n = 3$에서 $9 \le 27$이고, $n^2 \le 3^n$이면 $(n + 1)^2 \le 3n^2 \le 3^{n+1}$이라는 데서 나온다($3n^2 - (n + 1)^2 = 2n(n - 1) - 1 > 0$). 두 부등식을 곱하면 $n^2(n - 1) \le 2(n - 2) \cdot 3^n$이므로 모순이다.
:::

## 예시와 반례

:::example[2차원과 3차원의 정확한 값]
$R_1 = 2$입니다($\mathbb{Z}_3$ 전체는 합이 $0$인 세 원소입니다). (1)에 넣으면 $\frac{R_2^2}{9} + R_2 \le 7$이고, $R_2 = 5$이면 왼쪽이 $\frac{25}{9} + 5 > 7$이므로 $R_2 \le 4$입니다. 성분이 $0$과 $1$뿐인 점 넷이 캡 집합이므로 $R_2 = 4$입니다.

다시 넣으면 $\frac{R_3^2}{27} + R_3 \le 13$이고, $R_3 = 10$이면 왼쪽이 $13.7$을 넘으므로 $R_3 \le 9$입니다. $(s, t, s^2 + t^2)$ 꼴의 점 아홉 개는 캡 집합입니다. 합이 $0$인 세 점의 앞의 두 성분을 $p$, $p + d$, $p - d$로 쓰면 마지막 성분의 합은 $3$의 배수인 항을 빼고 $2(d_1^2 + d_2^2)$이고, 법 $3$에서 $d_1^2 + d_2^2 = 0$이면 $d_1 = d_2 = 0$이기 때문입니다. 따라서 $R_3 = 9$입니다.
:::

:::example[4차원에서의 어림]
$R_3 = 9$를 (1)에 넣으면 $\frac{R_4^2}{81} + R_4 \le 28$이고 $R_4 \le 22$를 얻습니다. (2)가 주는 값은 $\frac{2 \cdot 81}{4} = 40.5$입니다. 작은 차원에서는 (1)을 한 차원씩 따라가는 것이 (2)보다 훨씬 날카롭습니다. (2)는 그 점화식을 모든 $n$에서 한 줄로 요약한 것입니다.
:::

:::counterexample[작은 차원에서는 뜻이 없는 상한]
$n = 1$이면 (2)의 오른쪽은 $6$이고 $n = 2$이면 $9$입니다. 공간의 원소가 각각 $3$개와 $9$개이므로 이 두 경우에 (2)는 아무것도 알려 주지 않습니다. (2)가 $3^n$보다 작은 상한을 주는 것은 $n \ge 3$부터입니다.
:::

## 역사와 맥락

로스가 정수에서 쓴 논증을 유한체 위의 공간으로 옮긴 사람이 메슐럼입니다(Green의 글 4절). Zhang의 개관에 따르면 메슐럼의 1995년 결과는 원소의 개수가 홀수인 모든 유한 아벨군에 관한 것이고, 2012년에 Bateman과 Katz가 $(\mathbb{Z}_3)^n$에서의 상한을 어떤 $c > 0$에 대하여 $3^n/n^{1+c}$의 상수배로 낮추었습니다.

## 확인 질문

:::check[증명에서 $A$가 가장 큰 집합이라는 가정은 어디에 쓰였나요?]
어림 자체에는 쓰이지 않습니다. 세 항 등차수열이 없고 공집합이 아닌 모든 $A$에서 $\frac{|A|^2}{3^n} + |A| \le 3R_{n-1} + 1$이 성립합니다. 왼쪽이 $|A|$에 관하여 늘어나는 식이므로 가장 큰 집합에서 가장 강한 결론이 됩니다.
:::

:::check[$\mathbb{Z}_3$ 대신 $\mathbb{Z}_5$를 쓰면 푸리에 계수의 어림은 어떻게 바뀌나요?]
$1$의 다섯제곱근의 합도 $0$이므로 같은 방법으로 자명하지 않은 계수가 $5R_{n-1} - |A|$ 이하라는 어림을 얻습니다. 다만 $x + y = 2 \cdot z$가 $x + y + z = 0$과 같지 않으므로, $c_3 = -2$로 두고 해를 셉니다. $2$가 $5$와 서로소이므로 해의 개수의 어림도 그대로 쓸 수 있습니다.
:::
