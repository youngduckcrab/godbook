---
title: 맥디아미드 부등식
title_en: McDiarmid's Inequality
aliases: [유계 차분 부등식, 독립인 변수의 함수의 집중, 하나씩 바꾸어 보는 부등식, McDiarmid inequality, bounded differences inequality, independent bounded differences]
kind: theorem
field: probability
msc: ["60E15", "60G42"]
level: undergrad
summary: "독립인 여러 변수의 함수가 한 변수를 바꿀 때 조금만 변하면 그 값은 평균 가까이에 모인다. 변수를 하나씩 알려 주며 평균을 다시 셈하는 두브 마팅게일에 회프딩 부등식의 마팅게일 꼴을 써서 증명한다."
requires: [function, discrete-probability-space, expectation, linearity-of-expectation, independent-random-variables, joint-distribution, independence-of-grouped-variables, expectation-of-product-of-independent, conditional-expectation, finite-martingale, conditional-expectation-as-a-function, hoeffding-inequality]
proof: full
sources:
  - ref: afp-markov-chains-and-martingales
    loc: "McDiarmid_Inequality.thy:270, McDiarmid_Inequality.thy:732"
    checked: original
    note: "732행의 보조정리 mc_diarmid_inequality_classic 은 독립인 확률변수의 유한한 족과 하나의 좌표만 다른 두 점에서 값이 c_i 이하로 변하는 함수에 대한 한쪽 부등식이고, (1)의 첫 부등식과 상수가 같다. 이 항목은 이산 확률공간에서 적었으므로 함수의 가측성을 가정하지 않는다. 270행의 보조정리 mc_diarmid_inequality_aux 의 증명은 뒤쪽 좌표를 적분해 없앤 함수들의 이웃한 차를 만들고, 차마다 회프딩 보조정리를 써서 지수의 평균을 어림한다. 이 항목도 평균을 하나씩 다시 셈하는 같은 발상을 쓰고, 그것을 마팅게일로 적어 회프딩 부등식의 (2)에 넣는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]], 기댓값은 [[expectation|기댓값]], 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. $n$은 자연수, $W$는 집합이고, $F$는 $\{1, \dots, n\}$에서 $W$로의 함수 전체의 집합이다. $(\Omega, m)$은 이산 확률공간이고 $Y_1, \dots, Y_n : \Omega \to W$는 서로 독립인 함수이며, $\vec{Y}(\omega)$는 $i$에서의 값이 $Y_i(\omega)$인 $F$의 원소이다([[joint-distribution|결합분포와 주변분포]]).

함수 $f : F \to \mathbb{R}$와 $0$ 이상인 실수 $c_1, \dots, c_n$이 다음을 만족한다고 하자. $1 \le i \le n$이고, $y, y' \in F$가 $j \ne i$인 모든 $j$에서 $y(j) = y'(j)$이면
$$
|f(y) - f(y')| \le c_i
$$
이다. $X = f(\vec{Y})$, $v = c_1^2 + \dots + c_n^2$으로 두고 $v > 0$이라 하자. $\lambda$는 $0$ 이상인 실수이다.

그러면 $X$의 기댓값이 있고 다음이 성립한다.

1. (맥디아미드 부등식)
   $$
   \begin{aligned}
   &P(X - \mathbb{E}(X) \ge \lambda) \\
   &\quad \le \exp\Bigl(-\frac{2\lambda^2}{v}\Bigr), \\
   &P(X - \mathbb{E}(X) \le -\lambda) \\
   &\quad \le \exp\Bigl(-\frac{2\lambda^2}{v}\Bigr), \\
   &P(|X - \mathbb{E}(X)| \ge \lambda) \\
   &\quad \le 2\exp\Bigl(-\frac{2\lambda^2}{v}\Bigr)
   \end{aligned}
   $$
   이다.
2. (모든 한도가 같을 때) 모든 $c_i$가 양수 $c$이면
   $$
   \begin{aligned}
   &P\bigl(|X - \mathbb{E}(X)| \ge \lambda c\sqrt{n}\bigr) \\
   &\quad \le 2\exp(-2\lambda^2)
   \end{aligned}
   $$
   이다.
:::

:::english
Discrete probability spaces, expectation and mutual independence are as in the entries on discrete probability spaces, expectation and independent random variables. $n$ is a natural number, $W$ is a set, and $F$ is the set of all functions from $\{1, \dots, n\}$ to $W$. $(\Omega, m)$ is a discrete probability space, $Y_1, \dots, Y_n : \Omega \to W$ are mutually independent functions, and $\vec{Y}(\omega)$ is the element of $F$ whose value at $i$ is $Y_i(\omega)$.

Let $f : F \to \mathbb{R}$ be a function and $c_1, \dots, c_n$ nonnegative real numbers with the following property. If $1 \le i \le n$ and $y, y' \in F$ satisfy $y(j) = y'(j)$ for all $j \ne i$, then
$$
|f(y) - f(y')| \le c_i.
$$
Put $X = f(\vec{Y})$ and $v = c_1^2 + \dots + c_n^2$, and let $v > 0$. $\lambda$ is a nonnegative real number.

Then the expectation of $X$ exists and the following hold.

1. (McDiarmid's inequality)
   $$
   \begin{aligned}
   &P(X - \mathbb{E}(X) \ge \lambda) \\
   &\quad \le \exp\Bigl(-\frac{2\lambda^2}{v}\Bigr), \\
   &P(X - \mathbb{E}(X) \le -\lambda) \\
   &\quad \le \exp\Bigl(-\frac{2\lambda^2}{v}\Bigr), \\
   &P(|X - \mathbb{E}(X)| \ge \lambda) \\
   &\quad \le 2\exp\Bigl(-\frac{2\lambda^2}{v}\Bigr).
   \end{aligned}
   $$
2. (Equal bounds) If every $c_i$ is the same positive number $c$, then
   $$
   \begin{aligned}
   &P\bigl(|X - \mathbb{E}(X)| \ge \lambda c\sqrt{n}\bigr) \\
   &\quad \le 2\exp(-2\lambda^2).
   \end{aligned}
   $$
:::

## 직관

동전을 여러 번 던져 앞면을 세면 그 수는 평균 가까이에 모입니다. 합이 아닌 양은 어떨까요? 공 $m$개를 상자들에 마구 던져 넣은 뒤 빈 상자의 수를 세면, 이 수는 독립인 항의 합이 아닙니다. 한 상자가 비었다는 것은 다른 상자에 공이 많다는 뜻이기 때문입니다. 그런데도 빈 상자의 수는 평균 가까이에 모입니다. 공 하나를 옮겨도 빈 상자의 수는 많아야 하나 변한다는 것만으로 그렇습니다.

맥디아미드 부등식은 이것을 일반적으로 말합니다. 독립인 변수가 많고, 어느 하나도 결과를 크게 바꾸지 못하면 결과는 거의 정해진 것이나 다름없습니다. 함수가 어떤 식으로 주어졌는지, 평균이 얼마인지는 몰라도 됩니다. 확인할 것은 변수 하나를 바꿀 때의 변화뿐입니다.

증명은 변수를 하나씩 공개하는 놀이로 볼 수 있습니다. 아무것도 모를 때의 예측은 평균 $\mathbb{E}(X)$입니다. $Y_1$을 보고 예측을 고치고, $Y_2$를 보고 또 고치면 마지막에는 $X$ 자신이 됩니다. 예측의 열은 [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]에서 본 마팅게일입니다. $Y_t$를 보는 한 걸음에서 예측이 움직일 수 있는 폭은 $c_t$ 이하입니다. 여기에 [[hoeffding-inequality|회프딩 부등식]]의 마팅게일 꼴을 넣으면 끝입니다.

$f$가 합이면 회프딩 부등식의 (3)이 다시 나옵니다. $[a_i, b_i]$에 드는 변수 하나를 바꾸면 합은 $b_i - a_i$ 이하로 변합니다.

## 증명

:::idea
$M_t$를 $Y_1, \dots, Y_t$를 알 때의 $X$의 조건부 기댓값으로 둔다. 독립이므로 $M_t$는 앞의 $t$개를 본 값으로 고정하고 나머지에 대해서만 평균한 것이다. $t$번째 값만 다른 두 경우를 견주면 평균하는 두 함수가 어디서나 $c_t$ 이하로 다르다.
:::

:::hint
역사가 시각 $t - 1$까지 같은 두 결과에서 $M_t$의 값이 얼마나 다를 수 있는지 어림하면 회프딩 부등식의 (2)를 쓸 수 있다.
:::

:::proof
**기댓값.** $y, y' \in F$이면 좌표를 하나씩 바꾸어 $y$에서 $y'$으로 갈 수 있으므로 $|f(y) - f(y')| \le c_1 + \dots + c_n$이다. $X$는 유계이므로 기댓값이 있다.

**마팅게일.** $\Omega \ne \emptyset$이므로 $W \ne \emptyset$이다. $W$의 원소 하나를 값으로 하는 상수함수를 $Z_0$, $1 \le t \le n$에서 $Z_t = Y_t$로 두어 역사의 자료로 삼고 $M_t = \mathbb{E}(X \mid Z_{\le t})$로 두자. [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 (8)의 (i)에 의해 $M_0, \dots, M_n$은 마팅게일이다. $Z_0$이 상수이므로 $M_0 = \mathbb{E}(X)$이고, $X$는 시각 $n$까지로 정해지므로 $m(\omega) > 0$인 모든 $\omega$에서 $M_n(\omega) = X(\omega)$이다.

**$M_t$의 식.** $0 \le t \le n$, $y \in F$, $\omega \in \Omega$에 대하여 $i \le t$이면 $y(i)$, $i > t$이면 $Y_i(\omega)$를 $i$에서의 값으로 하는 $F$의 원소를 $[y, \omega]_t$라 하고
$$
f_t(y) = \mathbb{E}\bigl(f([y, \cdot]_t)\bigr)
$$
로 두자. 오른쪽은 $\omega$에서의 값이 $f([y, \omega]_t)$인 유계인 확률변수의 기댓값이다. $f_t(y)$는 $y(1), \dots, y(t)$에만 달려 있다. $m(\omega) > 0$이면
$$
M_t(\omega) = f_t(\vec{Y}(\omega))
$$
임을 보이자. $y = \vec{Y}(\omega)$, $A = \{Z_{\le t} = Z_{\le t}(\omega)\}$라 하면 $P(A) > 0$이고, $A$ 위에서는 $1 \le i \le t$인 $Y_i$의 값이 $y(i)$이므로 $X\chi_A = f([y, \cdot]_t)\,\chi_A$이다. $t = 0$이면 $A = \Omega$이고 $f([y, \cdot]_0) = X$이다. $t = n$이면 $f([y, \cdot]_n)$은 상수 $f(y)$이다. $1 \le t < n$이면 $\chi_A$는 $Y_1, \dots, Y_t$의, $f([y, \cdot]_t)$는 $Y_{t+1}, \dots, Y_n$의 함수이므로 [[independence-of-grouped-variables|나누어 묶은 확률변수의 독립]]의 (3)에 의해 둘은 독립이다. 어느 경우에나
$$
\mathbb{E}(X\chi_A) = f_t(y)\,P(A)
$$
이다(셋째 경우는 [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (2)). $P(A)$로 나누면 [[conditional-expectation|조건부 기댓값]]의 (1)에 의해 $M_t(\omega) = \mathbb{E}(X \mid A) = f_t(y)$이다.

**움직이는 폭.** $1 \le t \le n$이고 $m(\omega) > 0$, $m(\omega') > 0$이며 $Z_{\le t-1}(\omega) = Z_{\le t-1}(\omega')$이라 하자. $y = \vec{Y}(\omega)$, $y' = \vec{Y}(\omega')$은 $i \le t - 1$인 모든 $i$에서 값이 같다. 그러면 모든 $\eta \in \Omega$에서 $[y, \eta]_t$와 $[y', \eta]_t$는 $t$를 뺀 모든 곳에서 값이 같으므로 $|f([y, \eta]_t) - f([y', \eta]_t)| \le c_t$이다. 기댓값을 셈하면
$$
\begin{aligned}
&|M_t(\omega) - M_t(\omega')| \\
&\quad = |f_t(y) - f_t(y')| \le c_t
\end{aligned}
$$
이다([[linearity-of-expectation|기댓값의 선형성]]의 (2)와 (4)).

**(1)** [[hoeffding-inequality|회프딩 부등식]]의 (2)를 $N = n$인 이 마팅게일에 쓴다. 확률 $1$로 $M_n - M_0 = X - \mathbb{E}(X)$이고 이것은 $\max_t (M_t - M_0)$ 이하이므로 첫 부등식과 셋째 부등식이 나온다. 둘째는 $-f$에 첫째를 쓴 것이다.

**(2)** $v = nc^2$이다. (1)의 $\lambda$에 $\lambda c\sqrt{n}$을 넣는다.
:::

## 예시와 반례

:::example[빈 상자의 수]
공 $m$개를 상자 $n$개에 서로 독립으로, 어느 상자에나 같은 확률로 넣는다. $Y_i$를 $i$번째 공이 든 상자의 번호, $X$를 빈 상자의 수라 하자. 공 하나를 다른 상자로 옮기면 떠난 상자가 비게 되거나 도착한 상자가 비지 않게 될 뿐이므로 $X$는 많아야 $1$ 변한다. 상자 하나가 빌 확률은 $(1 - \tfrac1n)^m$이므로 $\mathbb{E}(X) = n(1 - \tfrac1n)^m$이고, (1)에 의해
$$
\begin{aligned}
&P(|X - \mathbb{E}(X)| \ge \lambda) \\
&\quad \le 2\exp\Bigl(-\frac{2\lambda^2}{m}\Bigr)
\end{aligned}
$$
이다. $m = n = 1000$이면 평균은 약 $367.7$이고, $60$ 이상 벗어날 확률은 $2\exp(-7.2)$, 곧 $0.0015$보다 작다.
:::

:::example[두 글의 긴 공통 부분열]
$0$과 $1$로 된 길이 $n$인 두 글을 공정한 동전 $2n$번으로 정한다. 두 글에서 차례를 지키며 글자를 골라 얻을 수 있는 공통된 글의 가장 긴 길이를 $X$라 하자. 글자 하나를 바꾸면, 앞서 고른 공통 부분열에서 그 자리를 쓴 글자 하나만 버리면 되므로 $X$는 많아야 $1$ 변한다. (1)에서 $v = 2n$이므로 $P(|X - \mathbb{E}(X)| \ge \lambda) \le 2\exp(-\lambda^2/n)$이다. $\mathbb{E}(X)$의 값을 몰라도 $X$가 그 가까이에 모인다는 것은 안다.
:::

:::counterexample[독립이 아닌 변수]
$Y_1$이 $0$과 $1$을 확률 $\tfrac12$로 갖고 $Y_2 = \dots = Y_n = Y_1$이라 하자. $f$가 좌표의 합이면 $W = \{0, 1\}$에서 모든 $c_i = 1$이지만, $X$는 $0$이거나 $n$이고 언제나 평균 $\tfrac{n}{2}$에서 $\tfrac{n}{2}$만큼 떨어져 있다. (1)의 셋째 부등식의 오른쪽은 $2\exp(-\tfrac{n}{2})$이고 $n \ge 2$이면 $1$보다 작다.
:::

:::counterexample[한 변수가 결과를 쥐고 있을 때]
$n \ge 2$이고 $f(y) = n\,y(1)$, $W = \{0, 1\}$이면 $c_1 = n$이고 나머지 $c_i$는 $0$이다. $v = n^2$이므로 (1)은 $\lambda$가 $n$에 견주어 작을 때 아무것도 말해 주지 않는다. $Y_1$이 공정한 동전이면 실제로 $X$는 평균에서 $\tfrac{n}{2}$만큼 떨어져 있다. 변수가 많다는 것만으로는 모자라고, 어느 변수도 혼자 큰 몫을 차지하지 않아야 한다.
:::

## 확인 질문

:::check[$f$의 조건을 $\vec{Y}$가 양의 확률로 갖는 값에서만 확인해도 되는가?]
$W_i = \{w : P(Y_i = w) > 0\}$이라 하고 $y(i) \in W_i$인 $y$들에서만 확인해도 된다. $W_i$에 들지 않는 값은 확률 $0$으로만 나오므로, 그 자리의 값을 $W_i$의 정해진 원소로 바꾼 뒤 $f$를 넣은 함수로 $f$를 갈아도 확률 $1$로 같은 $X$를 얻고, 새 함수는 모든 $y$에서 조건을 만족한다.
:::

:::check[아주마–회프딩 부등식을 바로 쓰면 무엇을 잃는가?]
$M_t$가 움직이는 폭이 $c_t$이고 증분의 평균이 $0$이므로 $|M_t - M_{t-1}| \le c_t$이다. [[azuma-hoeffding-inequality|아주마–회프딩 부등식]]의 (2)는 $\exp(-\lambda^2/(2v))$를 준다. 지수가 (1)의 $\tfrac14$이다. 폭이 $c_t$라는 것을 길이가 $2c_t$인 구간에 든다는 것으로 느슨하게 쓴 탓이다.
:::
