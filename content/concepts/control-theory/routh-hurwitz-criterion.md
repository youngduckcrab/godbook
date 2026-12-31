---
title: 루스–후르비츠 판정
title_en: The Routh–Hurwitz Criterion
aliases: [루스 판정법, 루스 표, 루스 배열, Routh criterion, Routh array, Routh table, Routh–Hurwitz stability criterion]
kind: theorem
field: control-theory
msc: ["93D20", "26C10"]
level: undergrad
summary: 실계수 다항식의 계수로 만든 루스 표의 첫 열이 끝까지 0이 아니면, 오른쪽 반평면의 근의 개수는 첫 열에서 부호가 바뀌는 횟수이다. 첫 열의 부호가 모두 같은 것이 모든 근의 실수부가 음수라는 것과 같다.
requires: [routh-reduction, argument-change-along-imaginary-axis]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "3.1.1절 Reminders on stability notions, Definition 6, Theorem 14–15, p.58"
    checked: original
    note: "출처는 표를 만드는 규칙과 두 판정을 적고(Theorem 15가 (1), Theorem 14가 (2), Definition 6이 (3)에 해당한다), 복소해석을 써서 증명할 수 있다고만 말한다. 출처는 최고차계수를 $a_0$으로 쓰므로 번호가 이 항목과 반대이다. 이 항목의 증명은 차수를 하나씩 줄이는 앞 항목을 되풀이한다."
  - ref: holtz-hermite-biehler-routh-hurwitz
    loc: "2절, Theorem 2, pp.2–3"
    checked: original
    note: "차수를 줄이는 단계를 되풀이해 판정한다는 생각이 거기에 있다. 출처는 상수항 쪽에서 줄인다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n \ge 1$이 정수이고 $p = a_nX^n + \cdots + a_0$이 $a_n \ne 0$인 실계수 다항식이라 하자. $k < 0$이면 $a_k = 0$으로 읽는다. 후르비츠 다항식과 오른쪽 반평면의 근의 개수 $r$은 [[argument-change-along-imaginary-axis|허수축을 따라 변하는 편각]]의 것이고, 근은 복소수 근을 나타나는 횟수만큼 센다.

**루스 열.** $q_n = p$로 두고 $k = n, n - 1, \dots, 1$의 차례로 다음을 한다. $q_k$는 차수가 $k$인 다항식이다. $q_k$의 $X^{k-1}$의 계수가 $0$이 아니면 $q_k$에서 [[routh-reduction|루스 단계]]로 얻은 다항식을 $q_{k-1}$이라 한다. $0$이면 거기에서 멈춘다. 이렇게 얻은 다항식의 열을 $p$의 **루스 열**(Routh sequence)이라 하고, $q_0$까지 얻을 때 루스 열이 **끝까지 이어진다**고 한다. $q_k$의 최고차계수를 $\rho_k$로 쓴다. $\rho_n = a_n$이고, $n - 1$ 이하인 $k$에서 $q_k$가 있으면 $\rho_k$는 $q_{k+1}$의 $X^k$의 계수이다.

다음이 성립한다.

1. (근의 개수) 루스 열이 끝까지 이어지면 $p$는 허수축 위에 근을 갖지 않고, $r$은 $\rho_n, \rho_{n-1}, \dots, \rho_0$에서 이웃한 두 수의 부호가 다른 자리의 개수와 같다.
2. (안정성) $p$가 후르비츠 다항식인 것은 정확히 루스 열이 끝까지 이어지고 $\rho_n, \rho_{n-1}, \dots, \rho_0$의 부호가 모두 같을 때이다.
3. (표로 계산하기) $q_k$가 있는 $k$와 정수 $j \ge 0$에 대하여 $q_k$의 $X^{k-2j}$의 계수를 $\rho_{k,j}$로 쓴다($k - 2j < 0$이면 $0$으로 읽는다). $q_{n-1}$이 있으면
   $$
   \begin{aligned}
   \rho_{n,j} &= a_{n-2j}, \\
   \rho_{n-1,j} &= a_{n-1-2j}
   \end{aligned}
   $$
   이고, $2 \le k \le n$이며 $q_{k-2}$가 있으면
   $$
   \begin{aligned}
   &\rho_{k-2,j} \\
   &= \frac{\rho_{k-1,0}\,\rho_{k,j+1} - \rho_{k,0}\,\rho_{k-1,j+1}}{\rho_{k-1,0}}
   \end{aligned}
   $$
   이다. $\rho_{k,0} = \rho_k$이다.

(3)의 수를 $k = n, n - 1, \dots, 0$의 줄로 늘어놓은 것을 **루스 표**(Routh table)라 하고, $\rho_n, \dots, \rho_0$은 그 첫 열이다. $a_{n-1} = 0$이면 루스 열은 $q_n$에서 멈춘다. $2 \le k \le n$이고 $q_{k-1}$이 있을 때, (3)의 식에서 $j = 0$으로 계산한 수가 $0$이라는 것은 루스 열이 $q_{k-1}$에서 멈춘다는 것과 같다.
:::

:::english
Let $n \ge 1$ and let $p = a_nX^n + \cdots + a_0$ be a real polynomial with $a_n \ne 0$; read $a_k = 0$ for $k < 0$. Let $r$ be the number of complex roots with positive real part, counted with multiplicity.

Put $q_n = p$. For $k = n, n-1, \dots, 1$, where $q_k$ has degree $k$: if the coefficient of $X^{k-1}$ in $q_k$ is nonzero, let $q_{k-1}$ be the polynomial obtained from $q_k$ by a Routh step; if it is zero, stop. This is the **Routh sequence** of $p$; it runs to the end if $q_0$ is reached. Let $\rho_k$ be the leading coefficient of $q_k$. Thus $\rho_n = a_n$, and for $k \le n - 1$ the number $\rho_k$ is the coefficient of $X^k$ in $q_{k+1}$.

1. If the Routh sequence runs to the end, then $p$ has no roots on the imaginary axis and $r$ is the number of places where two neighbours in $\rho_n, \rho_{n-1}, \dots, \rho_0$ have different signs.
2. $p$ is Hurwitz if and only if the Routh sequence runs to the end and $\rho_n, \dots, \rho_0$ all have the same sign.
3. Let $\rho_{k,j}$ be the coefficient of $X^{k-2j}$ in $q_k$ (zero if $k - 2j < 0$). If $q_{n-1}$ exists, then $\rho_{n,j} = a_{n-2j}$ and $\rho_{n-1,j} = a_{n-1-2j}$. If $2 \le k \le n$ and $q_{k-2}$ exists, then $\rho_{k-2,j} = (\rho_{k-1,0}\,\rho_{k,j+1} - \rho_{k,0}\,\rho_{k-1,j+1})/\rho_{k-1,0}$. Moreover $\rho_{k,0} = \rho_k$.

The numbers in (3), written in rows $k = n, n-1, \dots, 0$, form the **Routh table**, and $\rho_n, \dots, \rho_0$ is its first column. If $a_{n-1} = 0$, the sequence stops at $q_n$. If $2 \le k \le n$ and $q_{k-1}$ exists, the sequence stops at $q_{k-1}$ if and only if the formula in (3) gives $0$ for $j = 0$.
:::

## 직관

[[routh-reduction|루스의 차수 줄이기]]는 근을 하나씩 떼어 내는 기계입니다. 한 번 돌릴 때마다 차수가 하나 줄고, 앞의 두 계수의 부호를 보면 떼어 낸 근이 왼쪽 것이었는지 오른쪽 것이었는지 압니다. 부호가 같으면 왼쪽, 다르면 오른쪽입니다. 기계를 끝까지 돌리면 상수가 남고, 부호가 달랐던 횟수가 오른쪽 근의 개수입니다.

실제로 손으로 할 때는 다항식을 다시 쓸 필요가 없습니다. 다항식 $q_k$의 계수를 하나 걸러 두 줄로 나누어 적으면, 한 단계는 두 줄에서 새 줄 하나를 만드는 일이 됩니다. 아래 줄은 다음 다항식의 윗줄로 그대로 쓰입니다. 그래서 계수를 두 줄로 적고 시작해 줄을 하나씩 더해 가는 표가 됩니다.

첫 열에 $0$이 나오면 기계가 멈춥니다. 이때 $p$가 후르비츠 다항식이 아니라는 것은 알 수 있습니다. 후르비츠 다항식이라면 끝까지 돌아갔을 것이기 때문입니다. 그러나 오른쪽 근이 몇 개인지는 이 정리가 말해 주지 않습니다.

## 증명

:::idea
(1)은 앞 항목의 (2)를, (2)는 앞 항목의 (4)를 되풀이한 것이다. (3)은 앞 항목의 $q$의 계수를 적은 것이다.
:::

:::hint
$q_{k-1}$의 계수 가운데 $X^{k-1}, X^{k-3}, \dots$의 것은 $q_k$의 것과 같습니다. 나머지 계수만 새로 계산하면 됩니다.
:::

:::proof
**(1)** $q_0$은 $0$이 아닌 상수이므로 근이 없다. [[routh-reduction|루스의 차수 줄이기]]의 (1)을 거꾸로 되풀이하면 $q_1, q_2, \dots, q_n = p$도 허수축 위에 근을 갖지 않는다. $q_k$의 오른쪽 반평면의 근의 개수를 $r_k$라 하자. $q_k$에서 $q_{k-1}$로 갈 때 그 항목의 $c$는 $\rho_k/\rho_{k-1}$이다. 그 항목의 (2)에 의해 $\rho_k$와 $\rho_{k-1}$의 부호가 같으면 $r_k = r_{k-1}$이고, 다르면 $r_k = r_{k-1} + 1$이다. $r_0 = 0$이므로 $r = r_n$은 부호가 다른 자리의 개수이다.

**(2)** 루스 열이 끝까지 이어지고 부호가 모두 같으면 (1)에 의해 $p$는 허수축 위에 근이 없고 $r = 0$이므로 후르비츠 다항식이다. 거꾸로 $p$가 후르비츠 다항식이라 하자. $-p$의 루스 열은 $-q_n, -q_{n-1}, \dots$이므로 $a_n > 0$이라 해도 된다. $q_k$가 있고 후르비츠 다항식이며 $\rho_k > 0$이라 하자. $k \ge 1$이면 루스의 차수 줄이기의 (4)에 의해 $q_k$의 $X^{k-1}$의 계수가 양수이고 $q_{k-1}$은 후르비츠 다항식이다. 이 계수가 $\rho_{k-1}$이다. $k = n$에서 시작해 되풀이하면 $q_0$까지 얻고 모든 $\rho_k$가 양수이다.

**(3)** 앞의 두 식은 $q_n = p$에서, 그리고 $q_{n-1}$의 $X^{n-1-2j}$의 계수가 $q_n$의 것과 같다는 데서 나온다. $2 \le k \le n$이고 $q_{k-2}$가 있다고 하자. 루스의 차수 줄이기의 진술에 적은 $q$의 계수에서 보듯, 루스 단계에서 차수보다 $1, 3, 5, \dots$ 작은 지수의 계수는 그대로이다. 따라서 $\rho_{k-1,j}$는 $q_k$의 $X^{k-1-2j}$의 계수이기도 하고, $\rho_{k-2,j}$는 $q_{k-1}$의 $X^{k-2-2j}$의 계수이기도 하다. $k - 2 - 2j = k - 2(j+1)$이므로 $q_{k-1} = q_k - cXp_1$의 이 계수는
$$
\rho_{k,j+1} - \frac{\rho_{k,0}}{\rho_{k-1,0}}\,\rho_{k-1,j+1}
$$
이다. 여기서 $p_1$은 $q_k$의 항 가운데 지수가 $k - 1$, $k - 3$, …인 것의 합이고, $Xp_1$의 $X^{k-2(j+1)}$의 계수가 $q_k$의 $X^{k-1-2(j+1)}$의 계수 $\rho_{k-1,j+1}$이다. 통분하면 적은 식이다. $q_{k-2}$가 없어도 $q_{k-1}$이 있으면 이 식의 $j = 0$인 값은 $q_{k-1}$의 $X^{k-2}$의 계수이므로, 그것이 $0$이라는 것이 멈춘다는 뜻이다.
:::

## 예시와 반례

:::example[사차식의 루스 표]
$p = X^4 + 2X^3 + 3X^2 + 4X + 5$의 표는
$$
\begin{array}{c|ccc}
4 & 1 & 3 & 5 \\
3 & 2 & 4 & \\
2 & 1 & 5 & \\
1 & -6 & & \\
0 & 5 & &
\end{array}
$$
입니다. 셋째 줄은 $(2 \cdot 3 - 1 \cdot 4)/2 = 1$과 $(2 \cdot 5 - 1 \cdot 0)/2 = 5$이고, 넷째 줄은 $(1 \cdot 4 - 2 \cdot 5)/1 = -6$입니다. 첫 열 $1, 2, 1, -6, 5$에서 부호가 두 번 바뀌므로 오른쪽 반평면에 근이 두 개 있습니다. 계수가 모두 양수인데도 후르비츠 다항식이 아닙니다.
:::

:::counterexample[첫 열에 0이 나오면 개수를 말할 수 없는 경우]
$X^2 + 1$과 $X^2 - 1$은 모두 $X$의 계수가 $0$이어서 루스 열이 첫 단계에서 멈춥니다. 앞의 것은 근 $\pm i$가 허수축 위에 있어 오른쪽 근이 없고, 뒤의 것은 오른쪽 근이 $1$ 하나입니다. 첫 열은 둘 다 $1$ 다음에 $0$이 나오고 끝나므로 첫 열만 보아서는 구별되지 않습니다. 둘 다 후르비츠 다항식이 아니라는 것만 (2)에서 나옵니다.
:::

## 확인 질문

:::check[$X^3 + X^2 + 4X + 30$의 오른쪽 반평면의 근은 몇 개인가?]
첫 열은 $1$, $1$, $(1 \cdot 4 - 1 \cdot 30)/1 = -26$, $30$입니다. 부호가 두 번 바뀌므로 두 개입니다. 실제로 $(X + 3)(X^2 - 2X + 10)$이고 근은 $-3$과 $1 \pm 3i$입니다.
:::

:::check[루스 열이 끝까지 이어지고 최고차계수와 상수항의 부호가 다르면 무엇을 알 수 있는가?]
$\rho_0$은 $p$의 상수항과 같습니다. 단계마다 빼는 $cXp_1$의 상수항이 $0$이어서 상수항이 바뀌지 않기 때문입니다. 따라서 첫 열의 처음과 끝의 부호가 다르고, 부호가 바뀐 횟수는 홀수입니다. 오른쪽 반평면의 근이 홀수 개입니다.
:::
