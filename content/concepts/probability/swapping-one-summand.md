---
title: 합의 한 항 바꾸기
title_en: Swapping One Summand
aliases: [한 항 바꾸기 보조정리, 린데베르그의 바꾸기, Lindeberg swapping, individual swapping, "σ³ ≤ 𝔼|X|³"]
kind: lemma
field: probability
msc: ["60F05"]
level: undergrad
summary: "U 와 독립이고 기댓값이 0 인 X 를, 역시 U 와 독립이고 기댓값이 0 인 R 로 바꿀 때 시험함수의 기댓값 𝔼h(U + X) 가 얼마나 달라지는지를 누른다. 둘째 적률이 같으면 테일러 나머지의 기댓값 둘만 남는다. X 의 셋째 적률이 유한하면 둘째 적률의 제곱근 σ 는 σ³ ≤ 𝔼|X|³ 을 만족한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, square-root-exists, discrete-probability-space, random-variable-and-its-distribution, joint-distribution, independent-random-variables, expectation, linearity-of-expectation, expectation-of-product-of-independent, variance, sums-of-random-signs, smoothed-indicator-function, taylor-remainder-minimum-bound]
proof: full
sources:
  - ref: chin-clt-individual-swapping
    loc: "2. Proof of Theorem 1, 정리 1 의 증명의 식 (2)–(4)와 그 뒤 (p.3–4); 3. The Lindeberg–Feller CLT, 식 (6)과 그 뒤 (p.5)"
    checked: original
    note: "출처는 S_{n,i} 와 Z_{n,i} 의 기댓값의 차를 f″(S_{n,i}) 의 항까지 적고, Z_{n,i−1} 에 같은 어림을 쓴 뒤 둘을 합친다. (1)이 앞의 어림이고 (2)가 합친 것이다. 출처의 바꿔 넣는 확률변수는 표준정규 확률변수이고, 이 항목의 R 는 기댓값이 0 이고 분산이 있는 아무 이산 확률변수이다. 출처는 S_{n,i} 와 X_i 가 독립임을 쓴다고 적고, f′ 의 항의 기댓값이 0 이라는 것은 따로 적지 않는다. 출처에서는 두 확률변수의 분산이 같고, 다른 경우의 항 ½B₂|𝔼X² − 𝔼R²| 은 이 항목이 더했다."
  - ref: chatterjee-survey-stein-method
    loc: "5. Some open problems, 식 (5)와 그 앞 (p.19–20)"
    checked: original
    note: "여러 변수의 함수 h 에서 i번째 자리만 X_i 와 Z_i 로 다른 두 벡터를 견주고, 그 자리를 0 으로 둔 벡터에서 테일러 전개를 쓴다. 독립과 EX_i = 0, EX_i² = 1 로 두 기댓값의 앞부분이 같아진다는 논법이 이 항목의 것과 같다. 이 바꾸기를 Lindeberg 의 1922년 논문(참고문헌 [54])의 생각이라고 적는다."
  - ref: vershynin-berry-esseen
    loc: "4. Characteristic functions, 옌센 부등식을 쓰는 곳 (p.7); 10. Preparing the induction, 식 (10.3) 뒤 (p.14)"
    checked: original
    note: "출처는 E|X_k|³ 이 E X_k² 의 3/2 제곱 이상임을 까닭을 따로 적지 않고 쓰고(p.14), p.7 에서는 'σ ≤ ρ by Jensen’s inequality' 라 적는다. 기댓값이 0 이고 셋째 적률이 유한한 항에서 이것이 (4)의 부등식이다. (4)의 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간 위의 확률변수의 기댓값은 [[expectation|기댓값]]의 것이고, 분산이 있다는 것은 [[variance|분산]]의 것, 두 확률변수의 독립은 [[independent-random-variables|독립인 확률변수]]의 것, $|X|^3$은 [[sums-of-random-signs|공정한 부호의 합]]의 것이다. 시험함수와 $|h''| \le B_2$, $|h'''| \le B_3$이라는 말은 [[smoothed-indicator-function|매끄럽게 한 반직선의 지시함수]]의 것이고, 두 실수의 최소는 [[absolute-value]]의 것이다. 확률변수 $X$와 $0$ 이상인 실수 $B_2$, $B_3$에 대하여 $\omega$에서의 값이
$$
\min\Bigl\{\frac{B_3|X(\omega)|^3}{6},\ B_2X(\omega)^2\Bigr\}
$$
인 확률변수를 $\min\bigl\{\frac{B_3|X|^3}{6}, B_2X^2\bigr\}$으로 쓴다. 이것은 $0$ 이상이고 $B_2X^2$ 이하이므로, $X$의 분산이 있으면 기댓값이 있다.

$(\Omega, m)$을 이산 확률공간, $U$, $X$, $R$를 그 위의 확률변수, $h$를 시험함수라 하고 $|h''| \le B_2$, $|h'''| \le B_3$이라 하자. 다음이 성립한다. (1)–(3)에서 $X$의 분산이 있고 $\mathbb{E}(X) = 0$이며 $U$와 $X$는 독립이다. (2)와 (3)에서는 이에 더해 $R$의 분산이 있고 $\mathbb{E}(R) = 0$이며 $U$와 $R$는 독립이다. $X$와 $R$ 사이에는 아무 가정도 하지 않는다.

1. (한 항을 더하기)
   $$
   \begin{aligned}
   &\Bigl|\mathbb{E}(h(U + X)) - \mathbb{E}(h(U)) \\
   &\qquad - \tfrac12\,\mathbb{E}(h''(U))\,\mathbb{E}(X^2)\Bigr| \\
   &\quad \le \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|X|^3}{6}, B_2X^2\Bigr\}\Bigr)
   \end{aligned}
   $$
   이다.
2. (한 항을 바꾸기)
   $$
   \begin{aligned}
   &|\mathbb{E}(h(U + X)) - \mathbb{E}(h(U + R))| \\
   &\le \frac{B_2}{2}\,|\mathbb{E}(X^2) - \mathbb{E}(R^2)| \\
   &\quad + \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|X|^3}{6}, B_2X^2\Bigr\}\Bigr) \\
   &\quad + \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|R|^3}{6}, B_2R^2\Bigr\}\Bigr)
   \end{aligned}
   $$
   이다.
3. (둘째 적률이 같을 때) $\mathbb{E}(X^2) = \mathbb{E}(R^2)$이면
   $$
   \begin{aligned}
   &|\mathbb{E}(h(U + X)) - \mathbb{E}(h(U + R))| \\
   &\le \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|X|^3}{6}, B_2X^2\Bigr\}\Bigr) \\
   &\quad + \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|R|^3}{6}, B_2R^2\Bigr\}\Bigr)
   \end{aligned}
   $$
   이다.
4. (둘째 적률과 셋째 적률) $Y$가 $(\Omega, m)$ 위의 확률변수이고 $\mathbb{E}(|Y|^3) < \infty$이면, $Y$의 분산이 있고 $\sigma = \sqrt{\mathbb{E}(Y^2)}$은
   $$
   \sigma^3 \le \mathbb{E}(|Y|^3)
   $$
   을 만족한다. $\mathbb{E}(Y) = 0$이면 $\sigma^2 = \operatorname{Var}(Y)$이다.
:::

:::english
Expectations of random variables on a discrete probability space, the phrase "has a variance", independence of two random variables, and $|X|^3$ are those of the corresponding entries. Test functions and the phrases $|h''| \le B_2$, $|h'''| \le B_3$ are those of the entry on the smoothed indicator function. For a random variable $X$ and real numbers $B_2$, $B_3 \ge 0$, write $\min\bigl\{\frac{B_3|X|^3}{6}, B_2X^2\bigr\}$ for the random variable whose value at $\omega$ is
$$
\min\Bigl\{\frac{B_3|X(\omega)|^3}{6},\ B_2X(\omega)^2\Bigr\}.
$$
It is $\ge 0$ and at most $B_2X^2$, so it has an expectation if $X$ has a variance.

Let $U$, $X$, $R$ be random variables on a discrete probability space $(\Omega, m)$ and let $h$ be a test function with $|h''| \le B_2$ and $|h'''| \le B_3$. The following hold. In (1)–(3), $X$ has a variance, $\mathbb{E}(X) = 0$, and $U$ and $X$ are independent. In (2) and (3), in addition, $R$ has a variance, $\mathbb{E}(R) = 0$, and $U$ and $R$ are independent. Nothing is assumed about $X$ and $R$ together.

1. (Adding one summand)
   $$
   \begin{aligned}
   &\Bigl|\mathbb{E}(h(U + X)) - \mathbb{E}(h(U)) \\
   &\qquad - \tfrac12\,\mathbb{E}(h''(U))\,\mathbb{E}(X^2)\Bigr| \\
   &\quad \le \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|X|^3}{6}, B_2X^2\Bigr\}\Bigr).
   \end{aligned}
   $$
2. (Swapping one summand)
   $$
   \begin{aligned}
   &|\mathbb{E}(h(U + X)) - \mathbb{E}(h(U + R))| \\
   &\le \frac{B_2}{2}\,|\mathbb{E}(X^2) - \mathbb{E}(R^2)| \\
   &\quad + \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|X|^3}{6}, B_2X^2\Bigr\}\Bigr) \\
   &\quad + \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|R|^3}{6}, B_2R^2\Bigr\}\Bigr).
   \end{aligned}
   $$
3. (Equal second moments) If $\mathbb{E}(X^2) = \mathbb{E}(R^2)$, then
   $$
   \begin{aligned}
   &|\mathbb{E}(h(U + X)) - \mathbb{E}(h(U + R))| \\
   &\le \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|X|^3}{6}, B_2X^2\Bigr\}\Bigr) \\
   &\quad + \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|R|^3}{6}, B_2R^2\Bigr\}\Bigr).
   \end{aligned}
   $$
4. (Second and third moments) If $Y$ is a random variable on $(\Omega, m)$ with $\mathbb{E}(|Y|^3) < \infty$, then $Y$ has a variance and $\sigma = \sqrt{\mathbb{E}(Y^2)}$ satisfies
   $$
   \sigma^3 \le \mathbb{E}(|Y|^3).
   $$
   If $\mathbb{E}(Y) = 0$, then $\sigma^2 = \operatorname{Var}(Y)$.
:::

## 직관

합에서 항 하나 $X$를 떼어 낸 나머지를 $U$라 합시다. $X$가 작으면 $h(U + X)$는 $h(U) + h'(U)X + \frac12h''(U)X^2$과 거의 같습니다. 기댓값을 취하면 독립 덕분에 곱이 갈라집니다. $h'(U)X$의 기댓값은 $\mathbb{E}(h'(U))\,\mathbb{E}(X) = 0$이고, $h''(U)X^2$의 기댓값은 $\mathbb{E}(h''(U))\,\mathbb{E}(X^2)$입니다. $X$에 관해 남는 것은 둘째 적률 하나뿐입니다. 그러니 둘째 적률이 같은 $R$로 바꾸면 여기까지는 아무것도 달라지지 않고, 달라지는 것은 어림의 나머지뿐입니다.

나머지는 [[taylor-remainder-minimum-bound|두 가지로 누르는 테일러 나머지]]의 최솟값 꼴입니다. $X$가 작을 때는 $|X|^3$의 상수배여서 아주 작고, $X$가 클 때는 $X^2$의 상수배로 만족합니다. 그래서 셋째 적률이 없어도 이 보조정리를 쓸 수 있습니다.

$X$와 $R$ 사이에는 아무것도 가정하지 않습니다. $h(U + X)$와 $h(U + R)$를 직접 견주지 않고, 둘을 각각 $h(U)$와 견주기 때문입니다.

(4)는 둘째 적률이 정해져 있을 때 $|Y|$의 셋째 적률이 $\sigma^3$보다 작을 수 없다는 말입니다. $|Y|$가 확률 $1$로 한 값만 가지면 둘은 같습니다. 셋째 적률의 가정 하나로 둘째 적률까지 함께 어림하는 데 쓰입니다.

## 증명

:::idea
테일러 나머지의 부등식에 $x = U(\omega)$, $y = X(\omega)$를 넣고 기댓값을 취한다. (4)는 $(t - \sigma)^2(2t + \sigma) \ge 0$에 $t = |Y|$를 넣는다.
:::

:::hint
(2)는 (1)을 $X$와 $R$에 한 번씩 쓰고 뺀 것입니다. $\mathbb{E}(h(U))$는 지워지고, $\mathbb{E}(h''(U))$의 크기는 $B_2$ 이하입니다.
:::

:::proof
**1의 증명.** 시험함수의 정의에 의해 $h$, $h'$, $h''$은 유계이다. 따라서 [[linearity-of-expectation|기댓값의 선형성]]의 (4)에 의해 $h(U + X)$, $h(U)$, $h'(U)$, $h''(U)$는 모두 기댓값이 있다. $X$의 분산이 있으므로 [[variance|분산]]의 (1)의 (i)과 (2)에 의해 $X$와 $X^2$의 기댓값이 있다. $U$와 $X$가 독립이므로 [[independent-random-variables|독립인 확률변수]]의 (2)의 (ii)에 의해 $h'(U)$와 $X$는 독립이고 $h''(U)$와 $X^2$도 독립이다. [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (2)에 의해 두 곱의 기댓값이 있고
$$
\begin{aligned}
\mathbb{E}(h'(U)X) &= \mathbb{E}(h'(U))\,\mathbb{E}(X) \\
&= 0, \\
\mathbb{E}(h''(U)X^2) &= \mathbb{E}(h''(U))\,\mathbb{E}(X^2)
\end{aligned}
$$
이다. 확률변수
$$
\begin{aligned}
Q &= h(U + X) - h(U) \\
&\quad - h'(U)X - \tfrac12h''(U)X^2
\end{aligned}
$$
를 생각하자. 기댓값의 선형성의 (2)에 의해 $Q$의 기댓값이 있고, 위의 두 등식에 의해 (1)의 왼쪽은 $|\mathbb{E}(Q)|$이다. [[taylor-remainder-minimum-bound|두 가지로 누르는 테일러 나머지]]의 (3)에 $x = U(\omega)$, $y = X(\omega)$를 넣으면 모든 $\omega \in \Omega$에서
$$
\begin{aligned}
&|Q(\omega)| \\
&\quad \le \min\Bigl\{\frac{B_3|X(\omega)|^3}{6}, B_2X(\omega)^2\Bigr\}
\end{aligned}
$$
이다. 기댓값의 선형성의 (4)에 의해 $|\mathbb{E}(Q)|$는 오른쪽의 기댓값 이하이다.

**2의 증명.** (1)을 $X$와 $R$에 각각 쓴다. (1)의 왼쪽 절댓값 안의 수를 $X$에 대한 것은 $q_X$, $R$에 대한 것은 $q_R$라 하면
$$
\begin{aligned}
&\mathbb{E}(h(U + X)) - \mathbb{E}(h(U + R)) \\
&= \tfrac12\,\mathbb{E}(h''(U)) \\
&\qquad \cdot \bigl(\mathbb{E}(X^2) - \mathbb{E}(R^2)\bigr) \\
&\quad + q_X - q_R
\end{aligned}
$$
이다. 기댓값의 선형성의 (4)에 의해 $|\mathbb{E}(h''(U))| \le B_2$이므로 [[triangle-inequality|삼각부등식]]과 (1)에서 (2)가 나온다.

**3의 증명.** (2)의 오른쪽 첫 항이 $0$이다.

**4의 증명.** $|y| \le 1$이면 $y^2 \le 1$이고 $|y| > 1$이면 $y^2 \le |y|^3$이므로, 모든 실수 $y$에서 $y^2 \le 1 + |y|^3$이다. 기댓값의 선형성의 (1)과 (3)의 (ii)에 의해 $\mathbb{E}(Y^2) \le 1 + \mathbb{E}(|Y|^3) < \infty$이고, $Y$의 분산이 있다. $\sigma \ge 0$이고 $\sigma^2 = \mathbb{E}(Y^2)$이다. $t \ge 0$인 실수 $t$에서
$$
\begin{aligned}
0 &\le (t - \sigma)^2(2t + \sigma) \\
&= 2t^3 - 3\sigma t^2 + \sigma^3
\end{aligned}
$$
이다. $t = |Y(\omega)|$를 넣고 기댓값을 취하면 기댓값의 선형성의 (2)와 (3)의 (i)에 의해
$$
\begin{aligned}
0 &\le 2\,\mathbb{E}(|Y|^3) - 3\sigma\cdot\sigma^2 + \sigma^3 \\
&= 2\,\mathbb{E}(|Y|^3) - 2\sigma^3
\end{aligned}
$$
이므로 $\sigma^3 \le \mathbb{E}(|Y|^3)$이다. $\mathbb{E}(Y) = 0$이면 분산의 (2)에 의해 $\operatorname{Var}(Y) = \mathbb{E}(Y^2)$이다.
:::

## 예시와 반례

:::example[두 값을 갖는 X 를 공정한 부호로 바꾸기]
$X$가 확률 $1/5$로 $2$, 확률 $4/5$로 $-1/2$이라 합시다. $\mathbb{E}(X) = 2/5 - 2/5 = 0$이고 $\mathbb{E}(X^2) = 4/5 + 1/5 = 1$이며 $\mathbb{E}(|X|^3) = 8/5 + 1/10 = 17/10$입니다. $R$가 공정한 부호이면 $\mathbb{E}(R) = 0$, $\mathbb{E}(R^2) = \mathbb{E}(|R|^3) = 1$입니다. 둘 다 $U$와 독립이면 (3)에 의해
$$
\begin{aligned}
&|\mathbb{E}(h(U + X)) - \mathbb{E}(h(U + R))| \\
&\quad \le \frac{B_3}{6}\Bigl(\frac{17}{10} + 1\Bigr) = \frac{9B_3}{20}
\end{aligned}
$$
입니다. $U$의 분포는 이 어림에 나타나지 않습니다. (4)는 $1 \le 17/10$이라고 말합니다.
:::

:::example[X 가 확률 1 로 0 인 경우]
$P(X = 0) = 1$이면 $\mathbb{E}(X) = \mathbb{E}(X^2) = 0$이고 (1)의 양쪽은 모두 $0$입니다. (2)는
$$
\begin{aligned}
&|\mathbb{E}(h(U)) - \mathbb{E}(h(U + R))| \\
&\le \frac{B_2}{2}\,\mathbb{E}(R^2) \\
&\quad + \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|R|^3}{6}, B_2R^2\Bigr\}\Bigr)
\end{aligned}
$$
가 됩니다. 아무것도 없던 자리에 $R$를 넣으면 $R$의 둘째 적률만큼 달라질 수 있다는 뜻입니다. 분산이 $0$인 항을 바꿀 때는 값이 $0$인 상수로 바꾸면 달라지는 것이 없습니다.
:::

:::counterexample[U 와 X 가 독립이 아닌 X = −U]
$U$가 공정한 부호이고 $X = -U$라 합시다. $\mathbb{E}(X) = 0$이고 $U$와 $X$는 독립이 아닙니다. $R$가 $U$와 독립인 공정한 부호이면 $U + X = 0$이고, $U + R$는 확률 $1/4$로 $2$, $1/4$로 $-2$, $1/2$로 $0$입니다. 양의 실수 $c$에 대하여 $h(x) = 1/(c^2 + x^2)$로 두면 $\mathbb{E}(h(U + X)) - \mathbb{E}(h(U + R)) = \frac{1}{2c^2} - \frac{1}{2(c^2 + 4)} = \frac{2}{c^2(c^2 + 4)}$입니다. 그런데 $h(x) = c^{-2}g(x/c)$($g(x) = 1/(1 + x^2)$)이므로 $h'''$의 상한은 $g'''$의 상한에 $c^{-5}$을 곱한 것이고, $|g'''|$의 최댓값은 약 $4.669$입니다. $c = 5$로 두면 왼쪽은 $2/725$, 약 $0.0028$인데 (3)의 오른쪽은 $B_3/3$ 이하여서 약 $0.0005$ 이하입니다. (3)의 부등식이 깨집니다.
:::

## 확인 질문

:::check[𝔼(X) = 𝔼(R) 이지만 0 이 아니면 (2)는 그대로 성립하는가?]
증명은 그대로는 안 되지만 결론은 비슷하게 얻습니다. $h'(U)X$와 $h'(U)R$의 기댓값이 $\mathbb{E}(h'(U))\,\mathbb{E}(X)$로 같아서 뺄 때 지워지기 때문입니다. 필요한 것은 첫째 적률이 같다는 것입니다. 이 항목이 $0$으로 둔 것은 쓰는 곳에서 늘 기댓값을 빼고 시작하기 때문입니다.
:::

:::check[X 와 R 가 같은 확률변수이면 (3)은 무엇을 말하는가?]
왼쪽은 $0$이고 오른쪽은 같은 기댓값의 두 배입니다. 맞는 부등식이지만 헐겁습니다. (3)은 $X$와 $R$가 얼마나 닮았는지를 둘째 적률까지만 보고, 그 뒤는 두 나머지를 따로 누르기 때문입니다.
:::
