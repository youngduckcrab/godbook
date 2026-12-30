---
title: 상자 차원
title_en: Box Dimension
aliases: [아래 상자 차원, 위 상자 차원, 민코프스키 차원, box dimension, box-counting dimension, Minkowski dimension, upper box dimension, lower box dimension]
kind: definition
field: measure-theory
msc: ["28A80"]
level: undergrad
summary: "눈금을 절반씩 줄일 때 덮개 수가 자라는 지수의 하극한과 상극한을 아래 상자 차원과 위 상자 차원이라 하고, 눈금을 다른 방법으로 줄여도 같은 값이 나온다는 것과 유한집합, 선분, 상자의 차원을 증명한다."
requires: [set, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, number-of-functions, pigeonhole-principle, well-ordering-principle, floor-function, archimedean-property, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, upper-bound-and-supremum, sequence, limit-of-sequence, limit-of-sum-and-product, comparison-with-null-sequence, limits-preserve-inequalities, limit-superior-and-inferior, convergence-iff-limsup-equals-liminf, power-of-a-real-number, natural-logarithm, laws-of-logarithm, real-power, real-function-space, metric-space-examples, compact-metric-closed-and-bounded, diameter, totally-bounded, euclidean-metric-on-rn, norm-in-inner-product-space, rn-identifications-and-concatenation, closed-box-in-rn, convex-set, covering-number-at-a-scale]
sources:
  - ref: david-weierstrass-box-dimension
    loc: "2절 Corollary 2.2 와 그 증명의 첫머리 (p.7)"
    checked: original
    note: "출처는 상자 차원의 정의를 다른 책에 맡기고, 변의 길이가 L_m 이하인 정사각형으로 그래프를 덮는 가장 적은 개수가 근사적으로 c·L_m^{-D} 의 거듭제곱 법칙을 따르는 것으로 읽는다. 이 항목은 거듭제곱 법칙을 가정하지 않고 ln cvn_k(E)/(k ln 2) 의 상극한과 하극한으로 정한다. (1)과 (3)은 출처의 어림을 부등식으로 쓴 것에 해당하고, (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
  - ref: hickman-kakeya-conjecture
    loc: "5.3절 (p.15)"
    checked: original
    note: "출처는 민코프스키 차원이 ℝ³ 의 집합의 δ-근방의 부피가 0 으로 가는 빠르기를 잰다고 설명한다. 이 항목은 부피 대신 덮개 수로 정한다."
  - ref: michelucci-hausdorff-examples
    loc: "3.2절 Step 1 (p.7)"
    checked: original
    note: "정사각형을 크기가 같은 작은 정사각형 N² 개로 덮고 그 지름을 대각선으로 재어 하우스도르프 차원을 위에서 누른다. 예시 '단위 정사각형의 차원을 직접 세기'의 위쪽 어림이 같은 덮개를 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
공집합이 아닌 완전유계 집합의 덮개 수 $\operatorname{cvn}(E, \delta)$와 $\operatorname{cvn}_k(E)$는 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 것이다. 유계인 수열의 상극한과 하극한은 [[limit-superior-and-inferior|상극한과 하극한]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]], 양수의 거듭제곱 $b^t$은 [[real-power|양수의 실수 거듭제곱]]의 것이다. $n$은 자연수이고 $\mathbb{R}^n$에는 유클리드 거리를, $\mathbb{R}$에는 보통 거리를 준다.

**정의.** $E$가 $\mathbb{R}^n$의 공집합이 아닌 유계인 부분집합이거나 $\mathbb{R}$의 공집합이 아닌 유계인 부분집합이라 하자. $E$는 완전유계이고, 자연수 $k$에 대하여
$$
u_k = \frac{\ln \operatorname{cvn}_k(E)}{k \ln 2}
$$
로 정한 수열 $(u_k)$는 유계이다(아래 (2)). 그 하극한과 상극한
$$
\begin{aligned}
\underline{\dim}_{\mathrm B} E &= \liminf_{k \to \infty} u_k, \\
\overline{\dim}_{\mathrm B} E &= \limsup_{k \to \infty} u_k
\end{aligned}
$$
을 $E$의 **아래 상자 차원**(lower box dimension)과 **위 상자 차원**(upper box dimension)이라 한다. 둘이 같으면 $E$의 **상자 차원**이 있다고 하고, 그 값을 $E$의 **상자 차원**(box dimension)이라 하며 $\dim_{\mathrm B} E$로 쓴다. [[convergence-iff-limsup-equals-liminf|수렴과 상극한·하극한]]의 (1)에 의해 상자 차원이 있는 것은 정확히 $(u_k)$가 수렴할 때이고, 그 극한이 $\dim_{\mathrm B} E$이다. 공집합과 유계가 아닌 집합의 상자 차원은 정하지 않는다.

다음이 성립한다. (2)와 (3)에서 $E$는 정의의 것과 같다.

1. (수열의 지수) $b > 1$이 실수이고 $(a_k)$가 모든 항이 $1$ 이상인 실수의 수열이며, $\dfrac{\ln a_k}{k \ln b}$를 $k$번째 항으로 갖는 수열이 유계라 하자. 그 하극한을 $\alpha$, 상극한을 $\beta$라 하고, $t$를 실수라 하자.
   - (i) $t > \beta$이면 자연수 $K$가 있어 $K$ 이상인 모든 자연수 $k$에서 $a_k < b^{kt}$이다.
   - (ii) $t < \alpha$이면 자연수 $K$가 있어 $K$ 이상인 모든 자연수 $k$에서 $a_k > b^{kt}$이다.
   - (iii) $t < \beta$이면 모든 자연수 $K$에 대하여 $k \ge K$이고 $a_k > b^{kt}$인 자연수 $k$가 있다.
   - (iv) $t > \alpha$이면 모든 자연수 $K$에 대하여 $k \ge K$이고 $a_k < b^{kt}$인 자연수 $k$가 있다.
   - (v) $C > 0$이 실수라 하자. 어떤 자연수 $K$ 이상인 모든 자연수 $k$에서 $a_k \le C b^{kt}$이면 $\beta \le t$이고, 어떤 자연수 $K$ 이상인 모든 자연수 $k$에서 $a_k \ge C b^{kt}$이면 $\alpha \ge t$이다. 모든 자연수 $K$에 대하여 $k \ge K$이고 $a_k \ge C b^{kt}$인 $k$가 있으면 $\beta \ge t$이고, 모든 자연수 $K$에 대하여 $k \ge K$이고 $a_k \le C b^{kt}$인 $k$가 있으면 $\alpha \le t$이다.
   - (vi) (비교) $(a'_k)$도 모든 항이 $1$ 이상인 실수의 수열이고, 실수 $C > 0$과 $0$ 이상인 정수 $c$가 있어 모든 자연수 $k$에서 $a'_k \le C a_{k + c}$라 하자. 그러면 $\dfrac{\ln a'_k}{k \ln b}$를 $k$번째 항으로 갖는 수열도 유계이고, 그 하극한은 $\alpha$ 이하, 상극한은 $\beta$ 이하이다.
2. (범위) $(u_k)$는 유계이다. $E \subseteq \mathbb{R}^n$이면 $0 \le \underline{\dim}_{\mathrm B} E \le \overline{\dim}_{\mathrm B} E \le n$이고, $E \subseteq \mathbb{R}$이면 $0 \le \underline{\dim}_{\mathrm B} E \le \overline{\dim}_{\mathrm B} E \le 1$이다.
3. (모든 눈금) $t$는 실수이다.
   - (i) $t > \overline{\dim}_{\mathrm B} E$이면 실수 $C > 0$이 있어 $0 < \delta \le 1$인 모든 실수 $\delta$에서 $\operatorname{cvn}(E, \delta) \le C \delta^{-t}$이다.
   - (ii) $t < \underline{\dim}_{\mathrm B} E$이면 실수 $c > 0$이 있어 $0 < \delta \le 1$인 모든 실수 $\delta$에서 $\operatorname{cvn}(E, \delta) \ge c \delta^{-t}$이다.
   - (iii) $b > 1$이 실수이면 $k$번째 항이 $\dfrac{\ln \operatorname{cvn}(E, b^{-k})}{k \ln b}$인 수열은 유계이고, 그 하극한은 $\underline{\dim}_{\mathrm B} E$, 상극한은 $\overline{\dim}_{\mathrm B} E$이다.
4. (기본 값) 다음 집합들은 상자 차원이 있다.
   - (i) $E$가 공집합이 아닌 유한집합이면 $\dim_{\mathrm B} E = 0$이다.
   - (ii) $R \subseteq \mathbb{R}^n$이 [[closed-box-in-rn|비퇴화 닫힌 상자]]이면 $\dim_{\mathrm B} R = n$이다.
   - (iii) $x, y \in \mathbb{R}^n$이 서로 다른 점이면 둘을 잇는 [[convex-set|선분]] $\{(1 - t)x + ty : 0 \le t \le 1\}$의 상자 차원은 $1$이다.
5. ($\mathbb{R}$과 $\mathbb{R}^1$) $E \subseteq \mathbb{R}$이 공집합이 아니고 유계이면 $E^{*} = \{te_1 : t \in E\} \subseteq \mathbb{R}^1$도 그렇고, 모든 실수 $\delta > 0$에서 $\operatorname{cvn}(E^{*}, \delta) = \operatorname{cvn}(E, \delta)$이다. 따라서 $E$와 $E^{*}$는 아래 상자 차원이 같고 위 상자 차원이 같다.
:::

:::english
The covering numbers $\operatorname{cvn}(E, \delta)$ and $\operatorname{cvn}_k(E)$ of a nonempty totally bounded set are those of the entry on covering numbers. The limit superior and limit inferior of a bounded sequence, the natural logarithm $\ln$, and the powers $b^t$ of a positive number are as in the corresponding entries. $n$ is a natural number, $\mathbb{R}^n$ carries the euclidean metric, and $\mathbb{R}$ carries the usual metric.

**Definition.** Let $E$ be a nonempty bounded subset of $\mathbb{R}^n$, or a nonempty bounded subset of $\mathbb{R}$. Then $E$ is totally bounded, and the sequence $(u_k)$ given for natural numbers $k$ by
$$
u_k = \frac{\ln \operatorname{cvn}_k(E)}{k \ln 2}
$$
is bounded (see (2) below). Its limit inferior and limit superior
$$
\begin{aligned}
\underline{\dim}_{\mathrm B} E &= \liminf_{k \to \infty} u_k, \\
\overline{\dim}_{\mathrm B} E &= \limsup_{k \to \infty} u_k
\end{aligned}
$$
are called the **lower box dimension** and the **upper box dimension** of $E$. If the two are equal, we say that $E$ has a **box dimension**, and the common value is called the **box dimension** of $E$ and written $\dim_{\mathrm B} E$. The box dimension exists exactly when $(u_k)$ converges, and then the limit is $\dim_{\mathrm B} E$. The box dimension of the empty set and of unbounded sets is not defined.

The following hold. In (2) and (3), $E$ is as in the definition.

1. (Exponents of sequences) Let $b > 1$ be real, let $(a_k)$ be a sequence of reals all of whose terms are at least $1$, and suppose that the sequence whose $k$-th term is $\dfrac{\ln a_k}{k \ln b}$ is bounded. Let $\alpha$ be its limit inferior, $\beta$ its limit superior, and let $t$ be real.
   - (i) If $t > \beta$, there is a natural number $K$ with $a_k < b^{kt}$ for every natural number $k \ge K$.
   - (ii) If $t < \alpha$, there is a natural number $K$ with $a_k > b^{kt}$ for every natural number $k \ge K$.
   - (iii) If $t < \beta$, then for every natural number $K$ there is a natural number $k \ge K$ with $a_k > b^{kt}$.
   - (iv) If $t > \alpha$, then for every natural number $K$ there is a natural number $k \ge K$ with $a_k < b^{kt}$.
   - (v) Let $C > 0$ be real. If $a_k \le C b^{kt}$ for every natural number $k$ from some $K$ on, then $\beta \le t$; if $a_k \ge C b^{kt}$ for every natural number $k$ from some $K$ on, then $\alpha \ge t$. If for every natural number $K$ there is a $k \ge K$ with $a_k \ge C b^{kt}$, then $\beta \ge t$; if for every natural number $K$ there is a $k \ge K$ with $a_k \le C b^{kt}$, then $\alpha \le t$.
   - (vi) (Comparison) Let $(a'_k)$ also be a sequence of reals all of whose terms are at least $1$, and suppose that there are a real $C > 0$ and an integer $c \ge 0$ with $a'_k \le C a_{k + c}$ for every natural number $k$. Then the sequence whose $k$-th term is $\dfrac{\ln a'_k}{k \ln b}$ is also bounded, its limit inferior is at most $\alpha$, and its limit superior is at most $\beta$.
2. (Range) $(u_k)$ is bounded. If $E \subseteq \mathbb{R}^n$, then $0 \le \underline{\dim}_{\mathrm B} E \le \overline{\dim}_{\mathrm B} E \le n$; if $E \subseteq \mathbb{R}$, then $0 \le \underline{\dim}_{\mathrm B} E \le \overline{\dim}_{\mathrm B} E \le 1$.
3. (All scales) Let $t$ be real.
   - (i) If $t > \overline{\dim}_{\mathrm B} E$, there is a real $C > 0$ with $\operatorname{cvn}(E, \delta) \le C \delta^{-t}$ for every real $\delta$ with $0 < \delta \le 1$.
   - (ii) If $t < \underline{\dim}_{\mathrm B} E$, there is a real $c > 0$ with $\operatorname{cvn}(E, \delta) \ge c \delta^{-t}$ for every real $\delta$ with $0 < \delta \le 1$.
   - (iii) If $b > 1$ is real, the sequence whose $k$-th term is $\dfrac{\ln \operatorname{cvn}(E, b^{-k})}{k \ln b}$ is bounded, its limit inferior is $\underline{\dim}_{\mathrm B} E$, and its limit superior is $\overline{\dim}_{\mathrm B} E$.
4. (Basic values) The following sets have a box dimension.
   - (i) If $E$ is a nonempty finite set, then $\dim_{\mathrm B} E = 0$.
   - (ii) If $R \subseteq \mathbb{R}^n$ is a nondegenerate closed box, then $\dim_{\mathrm B} R = n$.
   - (iii) If $x, y \in \mathbb{R}^n$ are distinct points, the segment $\{(1 - t)x + ty : 0 \le t \le 1\}$ joining them has box dimension $1$.
5. ($\mathbb{R}$ and $\mathbb{R}^1$) If $E \subseteq \mathbb{R}$ is nonempty and bounded, then so is $E^{*} = \{te_1 : t \in E\} \subseteq \mathbb{R}^1$, and $\operatorname{cvn}(E^{*}, \delta) = \operatorname{cvn}(E, \delta)$ for every real $\delta > 0$. Hence $E$ and $E^{*}$ have the same lower box dimension and the same upper box dimension.
:::

## 직관

선분을 절반 크기의 조각으로 덮으려면 조각이 두 배로 들고, 정사각형을 절반 크기의 조각으로 덮으려면 네 배로 듭니다. 정육면체라면 여덟 배입니다. $2 = 2^1$, $4 = 2^2$, $8 = 2^3$이므로 지수가 차원입니다. 상자 차원은 이 관찰을 정의로 삼습니다. 눈금이 $2^{-k}$일 때의 덮개 수가 대략 $2^{ks}$으로 자라면 $\frac{\ln \operatorname{cvn}_k(E)}{k \ln 2}$은 $s$에 가까워지고, 이 $s$는 정수가 아니어도 됩니다.

덮개 수가 어떤 눈금에서는 빨리, 어떤 눈금에서는 천천히 자라면 극한이 없을 수 있습니다. 그래서 하극한과 상극한을 따로 정합니다. 위 상자 차원보다 큰 지수 $t$에서는 충분히 작은 눈금마다 덮개 수가 $2^{kt}$보다 작고, 위 상자 차원보다 작은 지수에서는 그렇지 않은 눈금이 끝없이 나옵니다((1)).

덮개 수에 상수를 곱하거나 눈금을 몇 단계 옮겨도 차원은 바뀌지 않습니다. 로그를 취하고 $k$로 나누면 상수의 몫은 $0$으로 가기 때문입니다. (1)의 (vi)이 이것이고, 덮는 도형을 정사각형이나 원판으로 바꾸어도 되는 까닭이 됩니다. 눈금을 절반이 아니라 $\frac{1}{3}$씩 줄여도 됩니다((3)의 (iii)). 삼등분을 되풀이하는 집합에는 이쪽이 편합니다.

## 증명

:::idea
$\frac{\ln a_k}{k \ln b}$와 $t$의 크기를 견주는 것은 $a_k$와 $b^{kt}$의 크기를 견주는 것과 같습니다. 그래서 상극한과 하극한에 관한 말을 모두 (1)의 부등식으로 옮겨 놓고, 나머지는 덮개 수의 부등식만 다룹니다. 눈금 $\delta$는 이웃한 두 눈금 $2^{-k}$ 사이에 끼웁니다.
:::

:::hint
$t > \beta$일 때, $k$번째 항부터의 상한들의 하한이 $\beta$라는 것을 쓰십시오. 상한 가운데 $t$보다 작은 것이 있습니까?
:::

:::hint
(3)에서는 $2^{-k} \le \delta$인 가장 작은 $k \ge 0$을 잡으십시오. $2^k$은 $\delta^{-1}$과 $2\delta^{-1}$ 사이에 있습니다.
:::

:::hint
상자의 차원을 아래에서 누르려면 상자 안에 서로 $2^{-k}$보다 먼 점을 $2^{kn}$의 상수배만큼 놓으십시오.
:::

:::proof
"덮개 (n)"은 [[covering-number-at-a-scale|눈금마다의 덮개 수]], "극한 (n)"은 [[limit-superior-and-inferior|상극한과 하극한]]의 번호이다. 거듭제곱과 로그의 계산은 [[real-power|양수의 실수 거듭제곱]]의 (4)와 (6), [[natural-logarithm|자연로그]]의 (1)과 (3), [[laws-of-logarithm|로그의 법칙]]의 (1)이다. $b > 1$이면 $\ln b > 0$이다.

**1의 증명.** $x_k = \dfrac{\ln a_k}{k \ln b}$로 쓰면 $\ln a_k = \ln(b^{kx_k})$이므로 $a_k = b^{kx_k}$이다. $b^{y}$은 $y$의 순증가인 함수이므로, 실수 $s$에 대하여 $a_k < b^{ks}$인 것은 정확히 $x_k < s$일 때이고 $a_k > b^{ks}$인 것은 정확히 $x_k > s$일 때이다. $A_K = \sup\{x_k : k \ge K\}$, $B_K = \inf\{x_k : k \ge K\}$로 두면 극한 (4)에 의해 $\beta = \inf\{A_K : K \in \mathbb{N}\}$이고 $\alpha = \sup\{B_K : K \in \mathbb{N}\}$이다.

(i) $t > \beta$이면 $t$는 $A_K$들의 하계가 아니므로 $A_K < t$인 $K$가 있고, $k \ge K$이면 $x_k \le A_K < t$이다. (ii) $t < \alpha$이면 같은 까닭으로 $B_K > t$인 $K$가 있고, $k \ge K$이면 $x_k \ge B_K > t$이다. (iii) $t < \beta \le A_K$이므로 $t$는 $\{x_k : k \ge K\}$의 상계가 아니고, $x_k > t$인 $k \ge K$가 있다. (iv) $t > \alpha \ge B_K$이므로 $t$는 $\{x_k : k \ge K\}$의 하계가 아니고, $x_k < t$인 $k \ge K$가 있다.

(v) $a_k \le Cb^{kt}$인 것은 정확히 $x_k \le t + \dfrac{\ln C}{k \ln b}$일 때이고, 부등호를 뒤집어도 같다. $\varepsilon > 0$이라 하자. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 자연수 $K_0$이 있어 $k \ge K_0$이면 $\left|\dfrac{\ln C}{k \ln b}\right| < \varepsilon$이다. 첫째 가정에서는 $K$와 $K_0$ 이상인 모든 $k$에서 $x_k \le t + \varepsilon$이므로 $\beta \le t + \varepsilon$이고, 둘째 가정에서는 같은 $k$에서 $x_k \ge t - \varepsilon$이므로 $\alpha \ge t - \varepsilon$이다. 셋째 가정에서는 모든 $K$에 대하여 $K$와 $K_0$ 이상이고 $x_k \ge t - \varepsilon$인 $k$가 있으므로 $A_K \ge t - \varepsilon$이고, 따라서 $\beta \ge t - \varepsilon$이다. 넷째 가정에서는 같은 방법으로 $B_K \le t + \varepsilon$이고 $\alpha \le t + \varepsilon$이다. $\varepsilon > 0$은 아무것이나 좋으므로 네 결론이 나온다.

(vi) $x'_k = \dfrac{\ln a'_k}{k \ln b}$로 쓰고, 모든 $k$에서 $x_k \le M$인 $M \ge 0$을 잡는다. $a'_k \ge 1$이므로 $x'_k \ge 0$이고, $\ln a'_k \le \ln C + (k + c)x_{k + c} \ln b$이므로
$$
\begin{aligned}
x'_k &\le \frac{|\ln C|}{k \ln b} + \frac{k + c}{k} M \\
&\le \frac{|\ln C|}{\ln b} + (1 + c) M
\end{aligned}
$$
이다. 곧 $(x'_k)$는 유계이다. $t > \beta$이면 (i)에 의해 어떤 $K$부터 $a_{k + c} < b^{(k + c)t}$이므로 $a'_k \le (Cb^{ct}) b^{kt}$이고, (v)에 의해 $(x'_k)$의 상극한은 $t$ 이하이다. $t > \beta$인 $t$는 아무것이나 좋으므로 상극한은 $\beta$ 이하이다. $t > \alpha$이고 $K$가 자연수이면 (iv)에 의해 $j \ge K + c$이고 $a_j < b^{jt}$인 $j$가 있고, $k = j - c \ge K$에서 $a'_k \le (Cb^{ct}) b^{kt}$이다. (v)에 의해 $(x'_k)$의 하극한은 $t$ 이하이고, 따라서 $\alpha$ 이하이다.

**5의 증명.** [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응]]의 (2)에 의해 $t$를 $te_1$로 보내는 함수는 $E$에서 $E^{*}$로의 전단사이고 거리를 보존한다. $E$는 [[totally-bounded]]의 (5)에 의해 완전유계이므로, 덮개 (1)의 (iv)에 의해 $E^{*}$는 완전유계이고 모든 $\delta > 0$에서 덮개 수가 같다. 완전유계인 집합은 유계이다. 덮개 수가 같으므로 $(u_k)$가 같다.

**2의 증명.** $E \subseteq \mathbb{R}$이면 5의 증명에 의해 $E$를 $E^{*} \subseteq \mathbb{R}^1$로 바꾸어도 $(u_k)$가 같으므로, $E \subseteq \mathbb{R}^n$이라 하자. 덮개 (7)의 $p$를 잡고 $q = n(n + p + 2)$로 두면 모든 $k$에서 $1 \le \operatorname{cvn}_k(E) \le 2^{q} 2^{kn}$이다. 따라서 $0 \le u_k \le n + q/k \le n + q$이고 $(u_k)$는 유계이다. $u_k \ge 0$이므로 하극한은 $0$ 이상이고, (1)의 (v)에 의해 상극한은 $n$ 이하이다. 하극한이 상극한 이하라는 것은 극한 (5)이다.

**3의 증명.** $0 < \delta \le 1$일 때 $2^{-k} \le \delta$인 $0$ 이상인 정수 $k$ 가운데 가장 작은 것을 $k(\delta)$로 쓴다. $\delta^{-1} \le 2^j$인 자연수 $j$가 있으므로([[archimedean-property|아르키메데스 성질]]과 $j \le 2^j$) $k(\delta)$는 있다. $k = k(\delta)$로 두면
$$
\delta^{-1} \le 2^{k} \le 2 \delta^{-1}
\qquad (\ast)
$$
이다. 왼쪽은 정의이다. $k = 0$이면 $2^k = 1 \le \delta^{-1}$이고, $k \ge 1$이면 $k$가 가장 작으므로 $\delta < 2^{-(k - 1)}$, 곧 $2^k < 2\delta^{-1}$이다.

(i) $t > \overline{\dim}_{\mathrm B} E \ge 0$이라 하자. (1)의 (i)에 의해 $K$가 있어 $k \ge K$이면 $\operatorname{cvn}_k(E) < 2^{kt}$이다. $k < K$이면 덮개 (2)에 의해 $\operatorname{cvn}_k(E) \le \operatorname{cvn}_K(E) \le \operatorname{cvn}_K(E)\, 2^{kt}$이다. $C_0 = \operatorname{cvn}_K(E) \ge 1$로 두면 $0$ 이상인 모든 정수 $k$에서 $\operatorname{cvn}_k(E) \le C_0 2^{kt}$이다. $k = k(\delta)$이면 $2^{-k} \le \delta$이므로 덮개 (2)와 $(\ast)$에 의해
$$
\begin{aligned}
\operatorname{cvn}(E, \delta) &\le \operatorname{cvn}_k(E) \\
&\le C_0 2^{kt} \le C_0 2^t \delta^{-t}
\end{aligned}
$$
이다.

(ii) $t \le 0$이면 $\delta^{-t} \le 1 \le \operatorname{cvn}(E, \delta)$이므로 $c = 1$로 된다. $0 < t < \underline{\dim}_{\mathrm B} E$라 하자. (1)의 (ii)에 의해 $K$가 있어 $k \ge K$이면 $\operatorname{cvn}_k(E) > 2^{kt}$이다. $c_0 = 2^{-Kt}$으로 두면 $c_0 \le 1$이고, $k < K$이면 $\operatorname{cvn}_k(E) \ge 1 \ge c_0 2^{kt}$이므로 $0$ 이상인 모든 정수 $k$에서 $\operatorname{cvn}_k(E) \ge c_0 2^{kt}$이다. $k = k(\delta)$라 하자. $k \ge 1$이면 $\delta < 2^{-(k - 1)}$이므로 덮개 (2)와 $(\ast)$에 의해
$$
\begin{aligned}
\operatorname{cvn}(E, \delta) &\ge \operatorname{cvn}_{k - 1}(E) \\
&\ge c_0 2^{(k - 1)t} \ge c_0 2^{-t} \delta^{-t}
\end{aligned}
$$
이다. $k = 0$이면 $\delta = 1$이고 $\operatorname{cvn}(E, 1) \ge 1 \ge c_0 2^{-t}$이다. $c = c_0 2^{-t}$으로 된다.

(iii) $a_k = \operatorname{cvn}(E, b^{-k})$로 두자. (i)을 $t = \overline{\dim}_{\mathrm B} E + 1$에 쓰면 $1 \le a_k \le C b^{kt}$이므로 $\dfrac{\ln a_k}{k \ln b}$는 $0$ 이상 $t + \dfrac{|\ln C|}{\ln b}$ 이하이다. 곧 유계이다. 그 하극한을 $\alpha_b$, 상극한을 $\beta_b$라 하자.

*$\beta_b \le \overline{\dim}_{\mathrm B} E$와 $\alpha_b \ge \underline{\dim}_{\mathrm B} E$.* $t > \overline{\dim}_{\mathrm B} E$이면 (i)에 의해 모든 $k$에서 $a_k \le Cb^{kt}$이므로 (1)의 (v)에 의해 $\beta_b \le t$이다. $t < \underline{\dim}_{\mathrm B} E$이면 (ii)에 의해 모든 $k$에서 $a_k \ge cb^{kt}$이므로 $\alpha_b \ge t$이다.

*$\beta_b \ge \overline{\dim}_{\mathrm B} E$.* $t > \beta_b$라 하자. $a_k \ge 1$이므로 $\beta_b \ge 0$이고 $t > 0$이다. (1)의 (i)에 의해 $K$가 있어 $k \ge K$이면 $a_k < b^{kt}$이다. $j$가 $2^j \ge b^K$인 자연수라 하고, $2^j \le b^k$인 가장 작은 자연수 $k$를 잡는다($\ln b > 0$이므로 그런 $k$가 있다). $b^k \ge b^K$이므로 $k \ge K$이다. $k$가 가장 작으므로 $k \ge 2$이면 $b^{k - 1} < 2^j$이고, $k = 1$이어도 $b^{0} = 1 < 2^j$이다. 따라서 $b^k < b2^j$이고, $b^{-k} \le 2^{-j}$이므로 덮개 (2)에 의해
$$
\operatorname{cvn}_j(E) \le a_k < b^{kt} < b^t 2^{jt}
$$
이다. 이것이 충분히 큰 모든 $j$에서 성립하므로 (1)의 (v)에 의해 $\overline{\dim}_{\mathrm B} E \le t$이다.

*$\alpha_b \le \underline{\dim}_{\mathrm B} E$.* $t > \alpha_b$라 하자. $t > 0$이다. $J$를 자연수라 하고 $b^K \ge 2^J$인 자연수 $K$를 잡는다. (1)의 (iv)에 의해 $k \ge K$이고 $a_k < b^{kt}$인 $k$가 있다. $2^j \le b^k$인 가장 큰 자연수 $j$를 잡으면($j = J$가 이 부등식을 만족하고, 그런 $j$는 위로 유계이다) $j \ge J$이고 $b^k < 2^{j + 1}$이며 $b^{-k} \le 2^{-j}$이다. 따라서 $\operatorname{cvn}_j(E) \le a_k < b^{kt} < 2^t 2^{jt}$이다. $J$는 아무것이나 좋으므로 (1)의 (v)에 의해 $\underline{\dim}_{\mathrm B} E \le t$이다.

두 부등식에서 $t$를 각각 $\beta_b$와 $\alpha_b$보다 큰 아무 수로 잡아도 되므로 등식을 얻는다.

**4의 증명.** (i) $E$의 원소가 $N$개이면 한 점 집합 $N$개가 덮개이므로([[diameter]]의 (3)) 모든 $k$에서 $\operatorname{cvn}_k(E) \le N = N \cdot 2^{k \cdot 0}$이고, (1)의 (v)와 (2)에 의해 위 상자 차원과 아래 상자 차원이 모두 $0$이다.

(ii) $R$가 $a$와 $b$가 정하는 비퇴화 닫힌 상자라 하자. 모든 $i$에서 $2^{-p} \le b_i - a_i$인 자연수 $p$가 있다. $k \ge p + 1$이라 하고 $M = 2^{k - 1 - p}$으로 두자. 모든 $i$에서 $m_i \in \{0, 1, \dots, M - 1\}$인 $m \in \mathbb{Z}^n$에 대하여 점 $a + 2^{1 - k} m$은 $R$의 원소이다. $2^{1 - k} m_i \le 2^{1 - k} M = 2^{-p}$이기 때문이다. 서로 다른 $m$, $m'$은 어떤 성분이 $1$ 이상 다르므로 두 점의 거리는 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)에 의해 $2^{1 - k} > 2^{-k}$ 이상이다. 이런 점은 [[number-of-functions|함수의 개수]]의 (3)에 의해 $M^n$개이므로 덮개 (1)의 (v)에 의해
$$
\operatorname{cvn}_k(R) \ge M^n = 2^{-(p + 1)n} 2^{kn}
$$
이다. (1)의 (v)에 의해 $\underline{\dim}_{\mathrm B} R \ge n$이고, (2)에 의해 두 차원이 모두 $n$이다.

(iii) 선분을 $I$, $L = \lVert x - y \rVert > 0$이라 하고 $z(t) = (1 - t)x + ty$로 쓰자. $z(t) - z(s) = (t - s)(y - x)$이므로 $\lVert z(t) - z(s) \rVert = |t - s| L$이다. $N = \lfloor 2^k L \rfloor + 1$로 두면 $0 \le j \le N - 1$인 정수 $j$에 대한 집합 $\{z(t) : j/N \le t \le (j + 1)/N\}$ $N$개가 $I$를 덮고, 지름은 $L/N < 2^{-k}$ 이하이다. 따라서 $\operatorname{cvn}_k(I) \le 2^k L + 1 \le (L + 1)2^k$이고 위 상자 차원은 $1$ 이하이다.

아래는 $2^k L \ge 2$인 $k$를 본다. $M < 2^k L$인 가장 큰 정수 $M$은 $M \ge 2^k L - 1 \ge 2^{k - 1} L$과 $M \ge 1$을 만족한다. $0 \le j \le M$인 정수 $j$에 대한 점 $z(j/M)$ $M + 1$개는 서로 $L/M > 2^{-k}$ 이상 떨어져 있으므로 덮개 (1)의 (v)에 의해 $\operatorname{cvn}_k(I) \ge \frac{L}{2} 2^k$이다. (1)의 (v)에 의해 아래 상자 차원은 $1$ 이상이다.
:::

## 예시와 반례

:::example[단위 정사각형의 차원을 직접 세기]
$\mathbb{R}^2$에서 $R = \{x : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$라 합시다. (4)의 (ii)의 증명에서 $p = 0$으로 잡아도 됩니다. $k \ge 1$이면 $\operatorname{cvn}_k(R) \ge 4^{k - 1}$입니다. 위로는 한 변이 $2^{-k - 1}$인 닫힌 정사각형 $4^{k + 1}$개가 $R$를 덮고, 그 지름은 $\sqrt{2} \cdot 2^{-k - 1} < 2^{-k}$입니다. 그래서 $u_k$는 $2 - \frac{2}{k}$ 이상 $2 + \frac{2}{k}$ 이하이고 $2$로 수렴합니다.
:::

:::example[하극한과 상극한이 다른 수열]
$a_k$를 다음과 같이 정합시다. 정수 $i \ge 0$에 대하여 $4^{i} \le k < 2 \cdot 4^{i}$이면 $a_k = 2^{4^i}$, $2 \cdot 4^i \le k < 4^{i + 1}$이면 $a_k = 2^{\frac{3}{2}k - 2 \cdot 4^i}$입니다. $\frac{\ln a_k}{k \ln 2}$은 첫째 구간에서 $\frac{4^i}{k}$, 둘째 구간에서 $\frac{3}{2} - \frac{2 \cdot 4^i}{k}$이므로 늘 $\frac{1}{2}$ 이상 $1$ 이하입니다. $k = 4^i$에서 $1$이고 $k = 2 \cdot 4^i$에서 $\frac{1}{2}$이므로 하극한은 $\frac{1}{2}$, 상극한은 $1$입니다. $\frac{1}{2} < t < 1$이면 $a_k < 2^{kt}$인 $k$와 $a_k > 2^{kt}$인 $k$가 모두 끝없이 나옵니다.
:::

:::counterexample[차원이 같아도 덮개 수의 비는 유계가 아닐 수 있다]
$a_k = 2^k$이고 $a'_k = k2^k$이면, $b = 2$일 때 두 수열의 지수는 $1$과 $1 + \frac{\ln k}{k \ln 2}$이고 둘 다 $1$로 수렴합니다. 그러나 $\frac{a'_k}{a_k} = k$는 유계가 아닙니다. (1)의 (vi)의 가정은 지수를 견주기에 충분한 조건이고, 지수가 같다고 해서 그 가정이 성립하지는 않습니다.
:::

## 확인 질문

:::check[모든 자연수 $k$에서 $3^k \le \operatorname{cvn}(E, 3^{-k}) \le 5 \cdot 3^k$이면 $\dim_{\mathrm B} E$는?]
$1$입니다. (1)의 (v)를 $b = 3$, $t = 1$로 쓰면 $\frac{\ln \operatorname{cvn}(E, 3^{-k})}{k \ln 3}$의 하극한은 $1$ 이상, 상극한은 $1$ 이하입니다. (3)의 (iii)에 의해 이것이 $E$의 아래 상자 차원과 위 상자 차원입니다.
:::

:::check[$\operatorname{cvn}_k(E)$ 대신 $\operatorname{cvn}_{k + 3}(E)$를 써서 $\frac{\ln \operatorname{cvn}_{k + 3}(E)}{k \ln 2}$의 상극한을 구하면 값이 달라지는가?]
달라지지 않습니다. $\operatorname{cvn}_{k + 3}(E) \le 1 \cdot \operatorname{cvn}_{k + 3}(E)$에 (1)의 (vi)을 $c = 3$으로 쓰면 새 상극한은 $\overline{\dim}_{\mathrm B} E$ 이하이고, $\operatorname{cvn}_k(E) \le \operatorname{cvn}_{k + 3}(E)$에 $c = 0$으로 쓰면 거꾸로의 부등식을 얻습니다.
:::
