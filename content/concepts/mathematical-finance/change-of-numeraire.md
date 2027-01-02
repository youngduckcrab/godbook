---
title: 기준자산의 변환
title_en: Change of Numeraire
aliases: [기준자산, 기준자산을 바꾼 위험중립 확률, 뉴메레르, numeraire, numeraire change]
kind: theorem
field: mathematical-finance
msc: ["91G20", "60G42"]
level: undergrad
summary: 가격을 재는 단위로 자산 0 대신 가치가 늘 양수인 자기조달 거래 전략을 쓸 때 위험중립 확률이 어떻게 바뀌는지를 정한다. 바뀐 확률은 본래의 확률에 마지막 시각의 두 단위의 비를 곱한 것이고, 그 아래에서 모든 전략의 가치를 새 단위로 잰 것이 마팅게일이다. 두 확률로 계산한 가격은 모든 시각에 같다.
requires: [multi-period-market, fundamental-theorem-multi-period, conditional-expectation-as-a-function, finite-martingale, conditional-expectation]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, 1.1 의 Definition 6 (p.3), Definition 8, Remark 2 (p.4), 1.2 의 Theorem 2 (p.5), 2.3 의 끝 (p.13), 3 Examples 의 Example 9 의 Q4–Q7 (p.15–16)"
    checked: original
    note: "출처는 모든 시각에 가격이 양수인 증권을 numeraire 라 하고, 위험중립 확률이 고른 numeraire 에 따라 달라진다고 적는다. 한 시기에서는 Theorem 2 가 상태가격에서 각 numeraire 의 확률을 만든다. 이 항목은 여러 시기에서 두 기준자산의 확률을 서로 바꾸는 식을 적고, 기준자산으로 증권 하나가 아니라 자기조달 거래 전략의 가치를 쓴다. p.13 은 가격이 늘 양수인 어떤 자산도 numeraire 가 될 수 있다고 적는다. Example 9 는 두 시기의 나무에서 현금을 기준으로 한 확률과 다른 증권을 기준으로 한 확률을 구하고, 둘째 확률로 다시 계산한 옵션의 가격이 상태가격으로 구한 것과 같음을 확인한다. 예시 '주식을 단위로 재기'와 같은 발상이다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "3.1.2절 (p.48), 3.2.2절 (p.55), 3.3 Exercises, Exercise 3.3 (p.61)"
    checked: original
    note: "출처는 이항 모형에서 채권 대신 주식을 numéraire 로 하여 가격을 구하는 두 단계를 적고, 값이 양수인 어떤 포트폴리오도 numéraire 가 될 수 있다고 적는다. Exercise 3.3 은 두 기준으로 한 시기의 옵션 가격을 각각 계산하게 하고, 두 식이 같아야 한다고 적는다. 예시 '주식을 단위로 재기'와 같은 발상이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Pricing/Numeraire.lean, numeraireMeasure (116–118줄), changeOfNumeraire (195–199줄)"
    checked: original
    note: "출처는 마지막 시각의 두 기준자산의 비를 처음의 비로 나눈 것을 밀도로 하여 확률을 바꾸고, 두 확률로 적은 가격이 같음을 증명한다. (2)의 식과 시각 0 에서의 (3)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
유한 시장과 자기조달 거래 전략, 그 가치 $V_t(\theta)$는 [[multi-period-market|여러 시기의 유한 시장]]의 것이고, $\mathcal{M}$과 $\mathbb{E}_q$는 [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]]의 것이다. 시장에 차익거래가 없다고 하자. 확률 질량 함수 $q > 0$에 대하여 $\mathbb{E}_q(Y \mid Z_{\le t})$는 $(\Omega, q)$ 위의 [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]이다.

**기준자산.** $\eta$가 자기조달 거래 전략이고 모든 $0 \le t \le N$에서 $V_t(\eta) > 0$일 때, $B_t = V_t(\eta)$로 정한 $B = (B_0, \dots, B_N)$을 **기준자산**(numeraire)이라 한다. $\Omega$ 위의 확률 질량 함수 $p > 0$ 가운데 모든 자기조달 거래 전략 $\theta$에서 $V_0(\theta)/B_0, \dots, V_N(\theta)/B_N$이 $(\Omega, p)$ 위의 마팅게일인 것 전체의 집합을 $\mathcal{M}^B$로 쓴다. 자산 $0$을 하나 계속 갖는 전략의 가치는 $S^0_t$이고, $B_t = S^0_t$이면 $\mathcal{M}^B = \mathcal{M}$이다.

다음이 성립한다.

1. (양수인 가치) $\eta$가 자기조달 거래 전략이고 $V_N(\eta) > 0$이면 모든 $0 \le t \le N$에서 $V_t(\eta) > 0$이다.
2. (**기준자산의 변환**) $B$가 기준자산이라 하자. $q \in \mathcal{M}$에 대하여
   $$
   q^B(\omega) = q(\omega)\,\frac{B_N(\omega)/S^0_N(\omega)}{B_0/S^0_0}
   $$
   로 정한 $q^B$는 $\mathcal{M}^B$의 원소이고, $q$를 $q^B$로 보내는 함수는 $\mathcal{M}$에서 $\mathcal{M}^B$로의 전단사이다.
3. (조건부 기댓값의 변환) $q \in \mathcal{M}$이고 $B$가 기준자산이면, 모든 함수 $Y : \Omega \to \mathbb{R}$와 $0 \le t \le N$에서
   $$
   \begin{aligned}
   &B_t\,\mathbb{E}_{q^B}\Bigl(\frac{Y}{B_N} \Bigm| Z_{\le t}\Bigr) \\
   &\quad = S^0_t\,\mathbb{E}_q\Bigl(\frac{Y}{S^0_N} \Bigm| Z_{\le t}\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
We use finite markets, self-financing strategies and their values $V_t(\theta)$, and the set $\mathcal{M}$ with expectations $\mathbb{E}_q$. Assume that the market has no arbitrage. For a probability mass function $q > 0$, $\mathbb{E}_q(Y \mid Z_{\le t})$ is the conditional expectation as a function on $(\Omega, q)$.

**Numeraire.** If $\eta$ is a self-financing strategy with $V_t(\eta) > 0$ for all $0 \le t \le N$, then $B = (B_0, \dots, B_N)$ with $B_t = V_t(\eta)$ is called a **numeraire**. Let $\mathcal{M}^B$ be the set of probability mass functions $p > 0$ on $\Omega$ such that $V_0(\theta)/B_0, \dots, V_N(\theta)/B_N$ is a martingale on $(\Omega, p)$ for every self-financing strategy $\theta$. Holding one unit of asset $0$ throughout has value $S^0_t$, and for $B_t = S^0_t$ we have $\mathcal{M}^B = \mathcal{M}$.

1. (Positive value) If $\eta$ is self-financing and $V_N(\eta) > 0$, then $V_t(\eta) > 0$ for all $0 \le t \le N$.
2. (**Change of numeraire**) Let $B$ be a numeraire. For $q \in \mathcal{M}$ the function $q^B(\omega) = q(\omega)\,\dfrac{B_N(\omega)/S^0_N(\omega)}{B_0/S^0_0}$ belongs to $\mathcal{M}^B$, and $q$ is sent to $q^B$ bijectively from $\mathcal{M}$ onto $\mathcal{M}^B$.
3. (Change of conditional expectations) If $q \in \mathcal{M}$ and $B$ is a numeraire, then for every function $Y : \Omega \to \mathbb{R}$ and $0 \le t \le N$, $B_t\,\mathbb{E}_{q^B}(Y/B_N \mid Z_{\le t}) = S^0_t\,\mathbb{E}_q(Y/S^0_N \mid Z_{\le t})$.
:::

## 직관

가격은 늘 무엇을 단위로 잰 수입니다. 같은 자산의 값을 금으로 잴 수도 있고 쌀로 잴 수도 있듯이, 여기서는 자산 $0$ 대신 가치가 늘 양수인 다른 전략 $B$를 단위로 씁니다.

단위를 바꾸면 공정한 확률도 바뀌어야 합니다. 자산 $0$으로 잴 때 공정한 확률 $q$에서 $B$로 잴 때 공정한 확률로 가려면, 마지막에 $B$가 자산 $0$에 견주어 비싸진 상태의 무게를 그 비율만큼 늘립니다. 그런 상태에서는 $B$로 잰 값이 작게 보이므로, 무게를 늘려 메우는 것입니다.

(3)은 단위와 확률을 함께 바꾸면 가격이 달라지지 않는다는 말입니다. 그래서 계산하기 쉬운 단위를 골라 써도 됩니다. 하지만 확률만 바꾸고 단위를 그대로 두면 틀립니다.

## 증명

:::idea
$M_t = B_t/S^0_t$는 $q$에 관한 마팅게일이다. $q^B$는 $q$에 $M_N/M_0$을 곱한 것이고, 역사 $h$의 확률은 $M$의 그 역사에서의 값만큼 바뀐다.
:::

:::hint
$q^B(\{Z_{\le t} = h\})$를 $M_t(h)$와 $q(\{Z_{\le t} = h\})$로 적어 본다.
:::

:::proof
$B_t = S^0_t$일 때 $\mathcal{M}^B = \mathcal{M}$인 것은 [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]]의 (1)의 (가)와 (다)가 같은 말이라는 것이다.

**(1)** 차익거래가 없으므로 [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]]의 (2)에 의해 $q \in \mathcal{M}$이 있고, 그 항목의 (1)의 (다)에 의해 $V_0(\eta)/S^0_0, \dots, V_N(\eta)/S^0_N$은 $(\Omega, q)$ 위의 마팅게일이다. $0 \le t \le N$이고 $\omega \in \Omega$일 때 $A = \{Z_{\le t} = Z_{\le t}(\omega)\}$로 두면 $V_t(\eta)/S^0_t$는 $A$에서 상수이므로, [[finite-martingale|유한 시각의 마팅게일]]의 (3)의 (iii)에 의해
$$
\frac{V_t(\eta)(\omega)}{S^0_t(\omega)}\,q(A) = \mathbb{E}_q\Bigl(\frac{V_N(\eta)}{S^0_N}\,\chi_A\Bigr)
$$
이다. 오른쪽은 $A$ 위의 양수들의 합이고 $A$는 $\omega$를 원소로 가지므로 양수이다. $q(A) > 0$과 $S^0_t > 0$에서 결론이 나온다.

**(3)과 (2)의 앞부분** $q \in \mathcal{M}$이라 하고 $M_t = B_t/S^0_t$로 두자. $M_t > 0$이고 $M_0, \dots, M_N$은 $(\Omega, q)$ 위의 마팅게일이며 $M_0$은 상수이다. $q^B = qM_N/M_0 > 0$이고 그 합은 $\mathbb{E}_q(M_N)/M_0 = 1$이므로 $q^B$는 확률 질량 함수이다. 모든 함수 $U : \Omega \to \mathbb{R}$에서 $\mathbb{E}_{q^B}(U) = \mathbb{E}_q(UM_N)/M_0$이다.

$A = \{Z_{\le t} = h\}$, $h \in Z_{\le t}(\Omega)$라 하자. $M_t$는 $A$에서 상수이므로 그 값을 $M_t(h)$로 쓰면, 마팅게일의 성질에 의해
$$
q^B(A) = \frac{\mathbb{E}_q(M_N\chi_A)}{M_0} = \frac{M_t(h)\,q(A)}{M_0}
$$
이다. 따라서 [[conditional-expectation|조건부 기댓값]]의 (1)의 (ii)에 의해 $A$ 위에서
$$
\begin{aligned}
\mathbb{E}_{q^B}(U \mid Z_{\le t}) &= \frac{\mathbb{E}_{q^B}(U\chi_A)}{q^B(A)} \\
&= \frac{\mathbb{E}_q(UM_N\chi_A)}{M_t(h)\,q(A)} \\
&= \frac{\mathbb{E}_q(UM_N \mid Z_{\le t})}{M_t}
\end{aligned}
$$
이다. $U = Y/B_N$을 넣으면 $UM_N = Y/S^0_N$이고 $1/M_t = S^0_t/B_t$이므로 (3)이다.

$\theta$가 자기조달 거래 전략이라 하자. $V_0(\theta)/S^0_0, \dots, V_N(\theta)/S^0_N$은 $(\Omega, q)$ 위의 마팅게일이므로 [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 (1)의 (ii)에 의해 $S^0_t\,\mathbb{E}_q(V_N(\theta)/S^0_N \mid Z_{\le t}) = V_t(\theta)$이다. (3)에 $Y = V_N(\theta)$를 넣으면
$$
\mathbb{E}_{q^B}\Bigl(\frac{V_N(\theta)}{B_N} \Bigm| Z_{\le t}\Bigr) = \frac{V_t(\theta)}{B_t}
$$
이고, 그 항목의 (8)의 (i)에 의해 이것은 $(\Omega, q^B)$ 위의 마팅게일이다. 따라서 $q^B \in \mathcal{M}^B$이다.

**(2)의 전단사** $p \in \mathcal{M}^B$라 하자. 위의 논증에서 쓴 것은 $q > 0$이고 모든 자기조달 거래 전략의 가치를 $S^0_t$로 나눈 것이 $q$에 관한 마팅게일이라는 것과 $B$가 자기조달 거래 전략의 양수인 가치라는 것뿐이다. $S^0_t$도 자기조달 거래 전략의 양수인 가치이므로, 같은 논증을 $p$와 $B$, $S^0$의 차례로 쓰면
$$
p'(\omega) = p(\omega)\,\frac{S^0_N(\omega)/B_N(\omega)}{S^0_0/B_0}
$$
은 모든 자기조달 거래 전략의 가치를 $S^0_t$로 나눈 것을 마팅게일로 만드는 양의 확률 질량 함수이다. 여러 시기의 자산가격 기본정리의 (1)에 의해 $p' \in \mathcal{M}$이다. 두 식의 인수는 서로 역수이므로 $(p')^B = p$이고, $q \in \mathcal{M}$에서 시작하면 $(q^B)' = q$이다. 따라서 전단사이다.
:::

## 예시와 반례

:::example[주식을 단위로 재기]
$N = 1$, $d = 1$, $\Omega = \{1, 2\}$, $Z_1(\omega) = \omega$이고 $S^0_t = \mathbf{1}$, $S^1_0 = 2$, $S^1_1 = (4, 1)$이라 합시다. $q = (1/3, 2/3)$입니다. $B_t = S^1_t$로 두면 $q^B = (1/3 \cdot 4/2,\ 2/3 \cdot 1/2) = (2/3, 1/3)$입니다.

$H = (1, 0)$의 시각 $0$의 가격은 자산 $0$을 단위로 하면 $1/3$이고, 자산 $1$을 단위로 하면 $2 \cdot \bigl(2/3 \cdot 1/4\bigr) = 1/3$입니다.
:::

:::counterexample[확률만 바꾸고 단위를 그대로 둘 때]
앞의 시장에서 $q^B$로 $H$의 평균을 내면 $2/3$이고, 이것은 $H$의 가격이 아닙니다. 가격이 $2/3$이면 차익거래가 있습니다. $q^B$는 $S^1$으로 나눈 값에 대해서만 공정한 확률입니다.
:::

## 확인 질문

:::check[기준자산을 두 배로 하면 확률이 바뀔까요?]
바뀌지 않습니다. $2B$를 쓰면 $B_N$과 $B_0$이 함께 두 배가 되므로 $q^{2B} = q^B$입니다.
:::

:::check[기준자산을 B 로 바꾸어도 확률이 그대로인 것은 언제일까요?]
모든 $\omega$에서 $B_N(\omega)/S^0_N(\omega) = B_0/S^0_0$일 때, 곧 마지막 시각의 비가 상태에 따라 변하지 않고 처음의 비와 같을 때입니다. 이때 마팅게일의 성질에 의해 중간 시각의 비도 같습니다.
:::
