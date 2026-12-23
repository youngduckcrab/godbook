---
written_by: Claude
status: reviewed
sources:
  - ref: stein-modular-forms
    loc: "2.1절 Examples of Modular Forms of Level 1, p.16 의 표 (무게 16 의 아이젠슈타인 급수에 나오는 3617)"
added: 2026-12-23
---

:::exercise[무게 18 의 고유형식의 계수]
$g = \mathbf{\Delta}\mathbf{E}_6 \in \mathbf{S}_{18}$이라 하고 $g$의 $n$번째 계수를 $a_n$으로 쓰자.

1. $a_1$, $a_2$, $a_3$을 $q$-전개의 곱으로 셈하여라.
2. $g$가 헤케 고유형식임을 말하고, 1번의 값만 써서 $a_4$, $a_6$, $a_9$, $a_{12}$를 구하여라.
:::

:::solution
1. $\mathbf{\Delta}$의 처음 계수는 $1$, $-24$, $252$이고 $\mathbf{E}_6$의 처음 계수는 $1$, $-504$, $-16632$이다([[ramanujan-tau-function|라마누잔 τ 함수]]의 (3), [[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (1)). 따라서
   $$
   \begin{aligned}
   a_1 &= 1, \\
   a_2 &= -24 - 504 = -528, \\
   a_3 &= 252 + 24 \cdot 504 - 16632 \\
   &= -4284
   \end{aligned}
   $$
   이다.
2. [[hecke-eigenform|헤케 고유형식]]의 (6)에 의해 $g$는 $a_1 = 1$인 헤케 고유형식이다. 무게가 $18$이므로 (3)의 (iv)에서
   $$
   \begin{aligned}
   a_4 &= a_2^2 - 2^{17} \\
   &= 278784 - 131072 \\
   &= 147712, \\
   a_9 &= a_3^2 - 3^{17} \\
   &= 18352656 - 129140163 \\
   &= -110787507
   \end{aligned}
   $$
   이고, (3)의 (iii)에서
   $$
   \begin{aligned}
   a_6 &= a_2a_3 = 2261952, \\
   a_{12} &= a_4a_3 = -632798208
   \end{aligned}
   $$
   이다.
:::

:::exercise[두 고유형식의 일차결합]
$k$가 $0$이 아닌 정수이고 $f$, $g$가 무게 $k$인 헤케 고유형식이며, $g$가 $f$의 상수배가 아니라 하자.

1. $\alpha$, $\beta$가 $0$이 아닌 복소수이면 $\alpha f + \beta g$는 헤케 고유형식이 아님을 보여라.
2. $k \in \{12, 16, 18, 20, 22, 26\}$이라 하자. $\mathbf{M}_k$에 드는 헤케 고유형식은 $\mathbf{E}_k$의 $0$이 아닌 상수배와 $\mathbf{S}_k$의 영함수가 아닌 원소뿐임을 보여라.
:::

:::solution
소수 $p$에서 $f$와 $g$의 $\mathbf{T}_p$에 대한 고윳값을 $\lambda_p$, $\mu_p$로 쓴다.

1. $h = \alpha f + \beta g$가 고윳값이 $\nu_p$인 헤케 고유형식이라고 하자. $\mathbf{T}_p$는 선형사상이므로 모든 소수 $p$에서
   $$
   \alpha(\lambda_p - \nu_p)\,f + \beta(\mu_p - \nu_p)\,g = 0
   $$
   이다. $\mu_p \ne \nu_p$인 $p$가 있으면 $g$는 $f$의 상수배가 되어 가정에 어긋난다. 그러므로 모든 $p$에서 $\mu_p = \nu_p$이고, 이때 $\alpha(\lambda_p - \nu_p)f$가 영함수이므로 $\lambda_p = \nu_p$이다. 곧 모든 소수 $p$에서 $\lambda_p = \mu_p$이다. [[hecke-eigenform|헤케 고유형식]]의 (4)에 의해 $g$는 $f$의 상수배이고, 이것은 가정에 어긋난다.
2. 헤케 고유형식의 (5)와 (6)에 의해 말한 함수들은 모두 헤케 고유형식이다. 거꾸로 $h \in \mathbf{M}_k$가 헤케 고유형식이라 하자. $\mathbf{S}_k$의 영함수가 아닌 원소 $g$를 하나 잡는다. $\mathbf{E}_k$는 첨점 형식이 아니고 $\dim_{\mathbb{C}} \mathbf{S}_k = 1$이므로 [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (3)에 의해 $h = \alpha\,\mathbf{E}_k + \beta g$인 복소수 $\alpha$, $\beta$가 있다. $g$는 $\mathbf{E}_k$의 상수배가 아니므로 1번에 의해 $\alpha$와 $\beta$ 가운데 하나는 $0$이다. $h$가 영함수가 아니므로 둘 다 $0$은 아니다.
:::

:::exercise[상수항이 0 이 아닌 고유형식]
$k$가 $4$ 이상인 짝수라 하자.

1. $f \in \mathbf{M}_k$가 헤케 고유형식이고 $f(\infty) \ne 0$이면 $f = f(\infty)\,\mathbf{E}_k$임을 보여라.
2. 다음 네 함수 가운데 헤케 고유형식인 것을 모두 골라라.
   $$
   \mathbf{E}_4^2\mathbf{E}_6, \quad \mathbf{E}_4^3, \quad \mathbf{E}_6^2, \quad \mathbf{E}_4^4
   $$
:::

:::solution
1. $f$의 $\mathbf{T}_p$에 대한 고윳값을 $\lambda_p$라 하자. [[hecke-operator|헤케 작용소]]의 (3)에 의해 $\mathbf{T}_p f = \lambda_p f$의 상수항은 $(1 + p^{k-1})f(\infty)$이다. $f(\infty) \ne 0$이므로 모든 소수 $p$에서 $\lambda_p = 1 + p^{k-1}$이고, 이것은 $\mathbf{E}_k$의 고윳값과 같다([[hecke-eigenform|헤케 고유형식]]의 (5)). 같은 항목의 (4)에 의해 $f = c\,\mathbf{E}_k$인 $c \ne 0$이 있고, 상수항을 견주면 $c = f(\infty)$이다.
2. [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (6)에 의해 $\mathbf{E}_4^2\mathbf{E}_6 = \mathbf{E}_{14}$이므로 이것은 헤케 고유형식이다.

   나머지 셋은 상수항이 $1$이다. 무게 $k$인 함수 $f$가 그 가운데 하나이고 헤케 고유형식이라면 1번의 증명에서 $\lambda_2 = 1 + 2^{k-1}$이고, 헤케 고유형식의 (2)에 의해 $q^2$의 계수는 $q$의 계수의 $1 + 2^{k-1}$배여야 한다. 무게 $12$이면 이 배수는 $2049$, 무게 $16$이면 $32769$이다. 아이젠슈타인 급수의 처음 계수에서 셈한 $q$와 $q^2$의 계수는 다음과 같다.

   | 함수 | $q$ | $q^2$ |
   |---|---|---|
   | $\mathbf{E}_4^3$ | $720$ | $179280$ |
   | $\mathbf{E}_6^2$ | $-1008$ | $220752$ |
   | $\mathbf{E}_4^4$ | $960$ | $354240$ |

   $2049 \cdot 720$과 $32769 \cdot 960$은 백만보다 커서 표의 값과 다르고, $2049 \cdot (-1008)$은 음수라서 표의 값과 다르다. 그러므로 셋은 모두 헤케 고유형식이 아니다.

고유형식의 곱은 고유형식일 수도 있고 아닐 수도 있다. $\mathbf{E}_4$와 $\mathbf{E}_4$의 곱 $\mathbf{E}_8$은 고유형식이지만 여기에 $\mathbf{E}_4$를 한 번 더 곱하면 그렇지 않다.
:::

:::exercise[τ(n) 이 홀수인 n]
$n$이 자연수라 하자.

1. $n$이 짝수이면 $\boldsymbol{\tau}(n)$이 짝수임을 보여라.
2. $n$이 홀수이면
   $$
   \begin{aligned}
   &12\,\boldsymbol{\tau}(n) \equiv 5\,\sigma_3(n) \\
   &\quad + 7\,\sigma_5(n) \pmod{24}
   \end{aligned}
   $$
   임을 보여라.
3. $\boldsymbol{\tau}(n)$이 홀수인 것은 정확히 $n$이 홀수의 제곱일 때임을 보여라.
:::

:::solution
1. $n = 2^r m$이고 $r \ge 1$, $m$은 홀수라 하자. [[multiplicativity-of-tau|τ 의 곱셈성]]의 (2)에 의해 $\boldsymbol{\tau}(n) = \boldsymbol{\tau}(2^r)\,\boldsymbol{\tau}(m)$이다. $\boldsymbol{\tau}(2) = -24$는 짝수이고, 같은 항목의 (3)의 식 $\boldsymbol{\tau}(2^{r+1}) = \boldsymbol{\tau}(2)\,\boldsymbol{\tau}(2^r) - 2^{11}\boldsymbol{\tau}(2^{r-1})$의 오른쪽은 짝수이므로 모든 $r \ge 1$에서 $\boldsymbol{\tau}(2^r)$은 짝수이다.
2. $n \ge 1$에서 $q^n$의 계수가 각각 $\sigma_3(n)$, $\sigma_5(n)$이고 상수항이 $0$인 $q$-전개를 갖는 함수를 $A$, $B$라 하자. $\mathbf{E}_4 = 1 + 240A$, $\mathbf{E}_6 = 1 - 504B$이다. [[discriminant-from-e4-and-e6|1728Δ = E₄³ − E₆²]]의 (1)에 넣고 $144$로 나누면
   $$
   \begin{aligned}
   12\,\mathbf{\Delta} &= 5A + 1200A^2 \\
   &\quad + 96000A^3 \\
   &\quad + 7B - 1764B^2
   \end{aligned}
   $$
   이다. $A$, $B$의 계수는 정수이고 $1200 = 24 \cdot 50$, $96000 = 24 \cdot 4000$이다. $n$이 홀수이면 $B^2$의 $q^n$의 계수
   $$
   \sum_{m=1}^{n-1} \sigma_5(m)\,\sigma_5(n - m)
   $$
   는 짝수이다. $m$의 항과 $n - m$의 항이 같고 $m \ne n - m$이어서 항이 둘씩 짝지어지기 때문이다. $1764 \cdot 2 = 24 \cdot 147$이므로 $1764B^2$의 $q^n$의 계수는 $24$의 배수이다. $q^n$의 계수를 견주면 주장을 얻는다.
3. $n$이 짝수이면 1번에 의해 $\boldsymbol{\tau}(n)$은 짝수이고, $n$은 홀수의 제곱이 아니다. $n$이 홀수라 하자. $e$가 홀수이면
   $$
   \begin{aligned}
   5e^3 + 7e^5 &= e^3(5 + 7e^2) \\
   &\equiv 12 \pmod{24}
   \end{aligned}
   $$
   이다. 실제로 $e^2 \equiv 1 \pmod 8$이므로 왼쪽은 법 $8$로 $12e^3 \equiv 4$와 합동이고, $3 \mid e$이면 왼쪽이 $3$의 배수, $3 \nmid e$이면 $e^2 \equiv 1 \pmod 3$이라 $5 + 7e^2$이 $3$의 배수이다. 왼쪽에서 $12$를 뺀 수는 $8$의 배수이면서 $3$의 배수이므로 $24$의 배수이다.

   $n$의 양의 약수의 개수를 $N$이라 하자. 약수는 모두 홀수이므로 2번의 오른쪽은 법 $24$로 $12N$과 합동이다. 그래서 $12(\boldsymbol{\tau}(n) - N)$은 $24$의 배수이고 $\boldsymbol{\tau}(n) - N$은 짝수이다. 약수 $e$를 $n/e$와 짝지으면([[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 (2)의 (iii)) $e = n/e$인 약수는 $n$이 제곱수일 때만 있고 그때 하나뿐이다. 따라서 $N$이 홀수인 것은 정확히 $n$이 제곱수일 때이다. $n$이 홀수인 제곱수이면 홀수의 제곱이다.

$12$ 이하에서 $\boldsymbol{\tau}(n)$이 홀수인 $n$은 $1$과 $9$뿐이고, 값은 $1$과 $-113643$이다.
:::

:::exercise[무게 16 의 합동식]
$g = \mathbf{\Delta}\mathbf{E}_4 \in \mathbf{S}_{16}$의 $n$번째 계수를 $a_n$으로 쓰자.

1. $\mathbf{E}_{16} = 1 + c \sum_{n=1}^{\infty} \sigma_{15}(n)\,q^n$인 유리수 $c$가 있다. $\mathbf{E}_{16} = \mathbf{E}_4^4 + (c - 960)\,g$임을 보이고, $q^2$의 계수를 견주어 $c = \frac{16320}{3617}$임을 보여라.
2. 모든 자연수 $n$에서 $a_n$은 정수이고
   $$
   a_n \equiv \sigma_{15}(n) \pmod{3617}
   $$
   임을 보여라.
3. $n = 2$에서 2번을 확인하여라.
:::

:::solution
1. $c$가 있다는 것은 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (4)이다. 양변은 $\mathbf{M}_{16}$의 원소이고, $\mathbf{E}_4^4$의 $q$의 계수가 $960$, $g$의 상수항과 $q$의 계수가 $0$과 $1$이므로 상수항과 $q$의 계수가 양변에서 같다. $\dim_{\mathbb{C}} \mathbf{M}_{16} = 2$이므로 [[first-coefficients-determine-modular-form|처음 몇 계수가 모듈러 형식을 정한다]]의 (5)에 의해 양변은 같다.

   $\sigma_{15}(2) = 1 + 2^{15} = 32769$이고, $\mathbf{E}_4^4 = \mathbf{E}_8^2$의 $q^2$의 계수는 $2 \cdot 61920 + 480^2 = 354240$, $a_2 = 216$이다([[hecke-operator-examples|헤케 작용소의 예]]의 (1)). 따라서
   $$
   \begin{aligned}
   32769\,c &= 354240 \\
   &\quad + 216(c - 960)
   \end{aligned}
   $$
   이고 $32553\,c = 146880$이다. $32553 = 9 \cdot 3617$, $146880 = 9 \cdot 16320$이므로 $c = \frac{16320}{3617}$이다.
2. $\mathbf{\Delta}$와 $\mathbf{E}_4$의 계수가 정수이므로 $a_n$은 정수이고, $\mathbf{E}_4^4$의 계수도 정수이다. 1번의 등식에 $3617$을 곱하면
   $$
   \begin{aligned}
   &3617\,\mathbf{E}_{16} \\
   &\quad = 3617\,\mathbf{E}_4^4 \\
   &\qquad + (16320 - 960 \cdot 3617)\,g
   \end{aligned}
   $$
   이다. $n \ge 1$에서 $q^n$의 계수를 법 $3617$로 견주면
   $$
   \begin{aligned}
   &16320\,\sigma_{15}(n) \\
   &\quad \equiv 16320\,a_n \pmod{3617}
   \end{aligned}
   $$
   이다. $16320 = 2^6 \cdot 3 \cdot 5 \cdot 17$이고 $3617$은 $2$, $3$, $5$, $17$ 가운데 어느 것으로도 나누어떨어지지 않으므로($3617 = 17 \cdot 212 + 13$) 두 수는 서로소이다. [[congruence-cancellation|합동식의 소거 법칙]]에 의해 $16320$을 지울 수 있다.
3. $\sigma_{15}(2) - a_2 = 32769 - 216 = 32553 = 9 \cdot 3617$이다.

[[ramanujan-congruence-modulo-691|라마누잔의 합동식]]과 같은 얼개이다. $\mathbf{E}_k$의 계수의 분모에 나오는 수가 첨점 형식의 계수와 약수의 거듭제곱의 합을 잇는다.
:::

:::exercise[소수에서의 τ 의 어림]
$p$가 소수라 하고 $t = |\boldsymbol{\tau}(p)|$라 하자. 이 문제는
$$
|\boldsymbol{\tau}(p)| \le p^6 + p^5
$$
을 보인다. $t > p^6 + p^5$이라고 가정하고 $\delta = t - p^6 - p^5$, $\theta = p^6 + \delta$라 하자.

1. $\theta + \dfrac{p^{11}}{\theta} \le t$임을 보여라.
2. $0$ 이상인 모든 정수 $r$에서 $|\boldsymbol{\tau}(p^{r+1})| \ge \theta\,|\boldsymbol{\tau}(p^r)|$임을 보여라.
3. $|\boldsymbol{\tau}(n)| \le Cn^6$인 $C$가 있다는 것과 어긋남을 보여라.
:::

:::solution
1. $\delta > 0$이므로 $\theta > p^6$이고 $\frac{p^{11}}{\theta} < p^5$이다. 따라서 $\theta + \frac{p^{11}}{\theta} < p^6 + \delta + p^5 = t$이다.
2. $r$에 대한 귀납법을 쓴다. $r = 0$이면 $\boldsymbol{\tau}(1) = 1$이고 $t = \theta + p^5 \ge \theta$이다. $r \ge 1$이고 $r - 1$에서 성립한다고 하면 $|\boldsymbol{\tau}(p^{r-1})| \le \frac{1}{\theta}|\boldsymbol{\tau}(p^r)|$이다. [[multiplicativity-of-tau|τ 의 곱셈성]]의 (3)과 1번에 의해
   $$
   \begin{aligned}
   &|\boldsymbol{\tau}(p^{r+1})| \\
   &\quad \ge t\,|\boldsymbol{\tau}(p^r)| - p^{11}|\boldsymbol{\tau}(p^{r-1})| \\
   &\quad \ge \Bigl(t - \frac{p^{11}}{\theta}\Bigr)|\boldsymbol{\tau}(p^r)| \\
   &\quad \ge \theta\,|\boldsymbol{\tau}(p^r)|
   \end{aligned}
   $$
   이다.
3. 2번을 거듭 쓰면 모든 자연수 $r$에서 $|\boldsymbol{\tau}(p^r)| \ge \theta^r$이다. [[coefficient-bound-for-cusp-forms|첨점 형식의 계수의 어림]]의 (4)에 의해 실수 $C$가 있어 모든 $r$에서 $|\boldsymbol{\tau}(p^r)| \le Cp^{6r}$이다. 그러므로
   $$
   \Bigl(\frac{\theta}{p^6}\Bigr)^r \le C
   $$
   가 모든 자연수 $r$에서 성립해야 한다. 그런데 $\frac{\theta}{p^6} = 1 + \frac{\delta}{p^6}$은 $1$보다 크고, [[bernoulli-inequality|베르누이 부등식]]에 의해 왼쪽은 $1 + \frac{r\delta}{p^6}$ 이상이라 위로 유계가 아니다. 모순이므로 $t \le p^6 + p^5$이다.

첨점 형식의 계수의 어림의 (4)에 있던 정하지 않은 상수 $C$가 소수에서는 $1 + \frac{1}{p}$로 바뀌었다. 상수가 있는 어림을 $p$의 거듭제곱마다 쓰고 점화식으로 되돌린 덕이다.
:::

:::exercise[헤케 작용소의 식과 E₂]
$p$를 소수라 하자. $z$에서의 값이
$$
p\,\mathbf{E}_2(pz) + \frac{1}{p} \sum_{b=0}^{p-1} \mathbf{E}_2\Bigl(\frac{z + b}{p}\Bigr)
$$
인 함수를 $U$라 하자. 헤케 작용소의 식에 $k = 2$와 $\mathbf{E}_2$를 넣은 것이다.

1. $U = (1 + p)\,\mathbf{E}_2$임을 보여라.
2. $\mathbf{E}_2$가 무게 $2$인 헤케 고유형식인지 판단하여라.
3. 헤케 고유형식의 정의에서 "$f \in \mathbf{M}_k$"를 "$f$가 $q$-전개를 갖고 헤케 작용소의 식으로 만든 함수가 모든 소수 $p$에서 $f$의 상수배"로 바꾸면 무엇이 달라지는지 $k = 2$에서 설명하여라.
:::

:::solution
1. $\mathbf{E}_2$는 $q$-전개를 갖고 상수항은 $1$, $n \ge 1$에서 $n$번째 계수는 $-24\sigma_1(n)$이다([[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 (1)). [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (3)과 [[hecke-operators-on-q-expansions|헤케 작용소와 q-전개]]의 (1)은 모듈러 형식이 아니어도 $q$-전개를 갖는 함수에 쓸 수 있다. 이에 의해 $U$는 $q$-전개를 갖고, 그 상수항은 $p + 1$, $n \ge 1$에서 $n$번째 계수는
   $$
   -24\bigl(\sigma_1(pn) + p\,\sigma_1(n/p)\bigr)
   $$
   이다. $p \nmid n$이면 $\sigma_1(n/p)$는 $0$으로 읽는다. [[divisor-power-sums|약수의 거듭제곱의 합]]의 (3)에 $r = 1$을 넣으면 괄호 안은 $\sigma_1(p)\,\sigma_1(n) = (1 + p)\,\sigma_1(n)$이다. $U$와 $(1 + p)\,\mathbf{E}_2$의 계수가 모두 같으므로 두 함수는 같다.
2. 아니다. 헤케 고유형식은 모듈러 형식이어야 하는데 $\mathbf{E}_2$는 어떤 무게의 모듈러 형식도 아니다([[transformation-of-weight-two-eisenstein-series|E₂ 의 변환식]]의 (5)). 게다가 $\mathbf{M}_2 = \{0\}$이므로([[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (4)) 무게 $2$인 헤케 고유형식은 하나도 없다.
3. 1번에 의해 $\mathbf{E}_2$는 바꾼 조건을 모든 소수 $p$에서 $1 + p$배로 만족한다. 그래서 바꾼 정의로는 무게 $2$에 $\mathbf{E}_2$와 그 상수배가 새로 들어온다. 헤케 작용소의 식이 상수배가 된다는 것은 계수에 관한 조건이고, $-1/z$에서의 등식 (M2)는 거기에서 따라 나오지 않는다.
:::
