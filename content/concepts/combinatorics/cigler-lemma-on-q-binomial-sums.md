---
title: 두 q-이항계수의 곱의 교대합
title_en: An Alternating Sum of Products of Two q-Binomial Coefficients
aliases: ["치글러의 보조정리", "로저스–라마누잔 항등식을 위한 보조정리", "Cigler's lemma", "alternating sum of products of Gaussian binomials"]
kind: lemma
field: combinatorics
msc: ["05A30", "11B65"]
level: undergrad
summary: "가운데에서 같은 거리만큼 떨어진 두 q-이항계수의 곱에 부호와 q의 거듭제곱을 붙여 모두 더하면 q-이항계수 하나가 된다는 등식을, q-파스칼 등식 두 개와 부호를 바꾸는 짝짓기만으로 증명한다."
requires: [ring, sum-over-a-finite-set-in-an-abelian-group, mathematical-induction, generalized-pentagonal-numbers, q-binomial-coefficient, q-pascal-identities, q-vandermonde-identity]
proof: full
sources:
  - ref: cigler-rogers-ramanujan-polynomial-versions
    loc: "(1), p. 1, (2)–(6), p. 2, Theorem 1, (7), p. 3, (12) 앞의 등식, p. 4"
    checked: original
    note: "(1)–(3)이 Theorem 1 의 (7)이고 증명도 출처의 길이다. 출처는 두 점화식으로 (2)와 (3)의 합이 (1)의 합과 같다는 것을 보인 뒤 (1)의 합이 q-파스칼 등식과 처음 값을 만족한다고 한다. 출처는 k 의 범위와 q 의 지수가 음수가 되는 항을 따로 적지 않고, 이 항목은 그것을 경우로 나눠 확인한다. 출처는 (1)을 와르나르(Warnaar)가 로저스의 q-두걸 합의 극한 경우로 얻었고, 크라텐탈러(Krattenthaler)에 따르면 잭슨의 q-딕슨 합의 극한 경우로도 볼 수 있으며, 파울레(Paule)의 변환의 특별한 경우이기도 하다고 적는다. (4)는 1쪽이 (1)의 왼쪽을 인수 (1 + q^j)/2 를 곱한 합으로 고쳐 쓴 것과 같은 합을 j ≥ 0 으로 모은 것이다. 출처는 그 꼴에서 q-차일베르거 알고리즘으로 하는 다른 증명도 적는다. 확인 질문 '증명의 짝짓기에서 스스로와 짝지어지는 항이 없는 까닭은?'의 짝짓기는 2쪽에 부호를 바꾸는 대합으로 적혀 있다. 4쪽은 (3) 대신 둘째 인수가 (2)와 같고 지수가 j(3j − 3)/2 인 합을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\genfrac{[}{]}{0pt}{}{n}{k}$와 그 값 $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$는 [[q-binomial-coefficient|q-이항계수]]의 것이다. $n$은 $0$ 이상인 정수이고 $k$는 정수이다. $j$가 정수이면 $j(3j-1)/2$와 $j(3j+1)/2$는 $0$ 이상인 정수이다([[generalized-pentagonal-numbers|일반화된 오각수]]). 아래에서 $\sum_{j \in \mathbb{Z}}$는 $0$이 아닌 항이 유한 개뿐인 합이고, 그런 항의 번호를 모두 품는 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]을 뜻한다. 유한집합을 어떻게 잡아도 합은 같다. $\mathbb{Z}[q]$에서 다음이 성립한다.

1. (두 인수의 위 번호가 같은 꼴)
   $$
   \begin{aligned}
   &\sum_{j \in \mathbb{Z}} (-1)^j q^{j(3j-1)/2} \\
   &\qquad \cdot \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n}{k+j} = \genfrac{[}{]}{0pt}{}{n}{k}
   \end{aligned}
   $$
2. (둘째 인수의 위 번호가 $1$만큼 큰 꼴)
   $$
   \begin{aligned}
   &\sum_{j \in \mathbb{Z}} (-1)^j q^{j(3j-1)/2} \\
   &\qquad \cdot \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n+1}{k+j} = \genfrac{[}{]}{0pt}{}{n}{k}
   \end{aligned}
   $$
3. (둘째 인수의 두 번호가 모두 $1$만큼 큰 꼴)
   $$
   \begin{aligned}
   &\sum_{j \in \mathbb{Z}} (-1)^j q^{j(3j+1)/2} \\
   &\qquad \cdot \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n+1}{k+j+1} \\
   &\quad = \genfrac{[}{]}{0pt}{}{n}{k}
   \end{aligned}
   $$
4. ($j$와 $-j$를 모은 꼴)
   $$
   \begin{aligned}
   &\genfrac{[}{]}{0pt}{}{n}{k}^2 + \sum_{j=1}^{n} (-1)^j q^{j(3j-1)/2} \\
   &\qquad \cdot (1 + q^j) \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n}{k+j} \\
   &\quad = \genfrac{[}{]}{0pt}{}{n}{k}
   \end{aligned}
   $$

$S$가 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $Q \in S$이면, q-이항계수를 $Q$에서의 값으로, $q$를 $Q$로 바꾼 등식이 $S$에서 성립한다.
:::

:::english
$\genfrac{[}{]}{0pt}{}{n}{k}$ and its value $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$ are as in the entry on $q$-binomial coefficients. $n$ is an integer with $n \ge 0$, and $k$ is an integer. If $j$ is an integer, then $j(3j-1)/2$ and $j(3j+1)/2$ are integers that are at least $0$ (see the entry on generalized pentagonal numbers). Below, $\sum_{j \in \mathbb{Z}}$ denotes a sum with only finitely many nonzero terms, and it means the sum over a finite set containing the indices of all such terms. The sum is the same for every choice of the finite set. The following hold in $\mathbb{Z}[q]$.

1. (The form in which both factors have the same upper index)
   $$
   \begin{aligned}
   &\sum_{j \in \mathbb{Z}} (-1)^j q^{j(3j-1)/2} \\
   &\qquad \cdot \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n}{k+j} = \genfrac{[}{]}{0pt}{}{n}{k}
   \end{aligned}
   $$
2. (The form in which the upper index of the second factor is larger by $1$)
   $$
   \begin{aligned}
   &\sum_{j \in \mathbb{Z}} (-1)^j q^{j(3j-1)/2} \\
   &\qquad \cdot \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n+1}{k+j} = \genfrac{[}{]}{0pt}{}{n}{k}
   \end{aligned}
   $$
3. (The form in which both indices of the second factor are larger by $1$)
   $$
   \begin{aligned}
   &\sum_{j \in \mathbb{Z}} (-1)^j q^{j(3j+1)/2} \\
   &\qquad \cdot \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n+1}{k+j+1} \\
   &\quad = \genfrac{[}{]}{0pt}{}{n}{k}
   \end{aligned}
   $$
4. (The form in which $j$ and $-j$ are collected)
   $$
   \begin{aligned}
   &\genfrac{[}{]}{0pt}{}{n}{k}^2 + \sum_{j=1}^{n} (-1)^j q^{j(3j-1)/2} \\
   &\qquad \cdot (1 + q^j) \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n}{k+j} \\
   &\quad = \genfrac{[}{]}{0pt}{}{n}{k}
   \end{aligned}
   $$

If $S$ is a commutative ring with unity (in the sense of the entry on rings) and $Q \in S$, then the identities obtained by replacing the $q$-binomial coefficients by their values at $Q$ and $q$ by $Q$ hold in $S$.
:::

## 직관

(4)를 보면 $\genfrac{[}{]}{0pt}{}{n}{k}^2$에서 출발해 양옆의 두 q-이항계수의 곱을 번갈아 빼고 더하면 제곱이 풀려 $\genfrac{[}{]}{0pt}{}{n}{k}$ 하나가 됩니다. $q = 1$을 넣은 등식도 이미 그렇습니다. $n = 4$, $k = 2$이면 $6^2 - 2 \cdot 4 \cdot 4 + 2 \cdot 1 \cdot 1 = 6$입니다.

이 등식은 곱을 하나로 줄이는 데보다 거꾸로 하나를 곱들의 합으로 늘리는 데 씁니다. $\genfrac{[}{]}{0pt}{}{n}{k}$에 $q^{k^2}$을 곱해 $k$에 걸쳐 더하는 합은 그대로 두면 어떻게 더할지 보이지 않습니다. 그런데 $\genfrac{[}{]}{0pt}{}{n}{k}$를 (1)의 왼쪽으로 바꾸면 $j$를 고정한 합이 [[q-vandermonde-identity|q-반데르몽드 등식]]의 꼴이 되어 더해집니다. 지수 $j(3j-1)/2$에 $j^2$이 보태져 나중에 $j(5j-1)/2$이 됩니다.

증명은 짝짓기입니다. 위 번호가 $n$인 합과 $n + 1$인 합의 차이는 부호가 서로 반대인 항의 쌍으로 이루어져 모두 지워집니다.

## 증명

:::idea
(1)의 왼쪽을 $f(n, k)$라 하자. [[q-pascal-identities|q-파스칼 등식]]의 (i)과 (ii)로 (2)와 (3)의 왼쪽도 $f(n, k)$라는 것을 먼저 보인다. 그러면 $f(n+1, k)$를 $f(n, k)$와 $f(n, k-1)$로 쓸 수 있고, 그 식은 q-이항계수의 점화식과 같다.
:::

:::hint
(2)에서 $\genfrac{[}{]}{0pt}{}{n+1}{k+j}$를 펼치고 남는 합의 $j$를 $1 - j$로 바꾸어 보라. (3)에서는 $j$를 $-1 - j$로 바꾼다.
:::

:::proof
**약속.** $0$이 아닌 항에서는 $0 \le k - j \le n$이므로 어느 합에서나 $0$이 아닌 항은 유한 개이다. 번호를 전단사로 바꾸거나 합을 둘로 나누는 것은 유한집합 위의 합의 (3), (4), (7)이다. $q$의 음의 거듭제곱은 q-파스칼 등식의 읽는 약속대로 $0$인 q-이항계수에 곱해질 때만 나오고, 그 항은 $0$이다. (1), (2), (3)의 왼쪽을 차례로 $f(n, k)$, $g(n, k)$, $h(n, k)$로 쓴다.

**$g(n, k) = f(n, k)$.** $k > n$이면 양쪽이 $0$이다. 실제로 $k - j \le n$이고 $k + j \le n + 1$이면 $2k \le 2n + 1$이므로 $k \le n$이다. $k \le n$이라 하자. q-파스칼 등식의 (1)의 (i)에 의해
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{n+1}{k+j} = \genfrac{[}{]}{0pt}{}{n}{k+j} \\
&\quad + q^{n+1-k-j} \genfrac{[}{]}{0pt}{}{n}{k+j-1}
\end{aligned}
$$
이다. $j(3j-1)/2 - j = 3j(j-1)/2$이므로 $g(n, k) - f(n, k)$는
$$
\begin{aligned}
&u_j = (-1)^j q^{(n+1-k) + 3j(j-1)/2} \\
&\qquad \cdot \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n}{k+j-1}
\end{aligned}
$$
를 모든 정수 $j$에 걸쳐 더한 것이다. 지수는 $n + 1 - k \ge 1$ 이상이다. $j$를 $1 - j$로 바꾸면 $j(j-1)$은 그대로이고, 두 q-이항계수는 $\genfrac{[}{]}{0pt}{}{n}{k-1+j}$와 $\genfrac{[}{]}{0pt}{}{n}{k-j}$로 서로 자리를 바꾸며, 부호는 반대가 된다. 곧 $u_{1-j} = -u_j$이다. $j$에 $1 - j$를 대응시키는 함수는 $1$ 이상인 정수 전체에서 $0$ 이하인 정수 전체로 가는 전단사이므로
$$
\sum_{j \le 0} u_j = \sum_{j \ge 1} u_{1-j} = -\sum_{j \ge 1} u_j
$$
이고, 전체 합은 $0$이다.

**$h(n, k) = f(n, k)$.** $k < 0$이면 양쪽이 $0$이다. $k - j \ge 0$이고 $k + j + 1 \ge 0$이면 $2k \ge -1$이므로 $k \ge 0$이기 때문이다. $k \ge 0$이라 하자. q-파스칼 등식의 (1)의 (ii)에 의해
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{n+1}{k+j+1} = \genfrac{[}{]}{0pt}{}{n}{k+j} \\
&\quad + q^{k+j+1} \genfrac{[}{]}{0pt}{}{n}{k+j+1}
\end{aligned}
$$
이다. 첫째 항이 주는 합 $\sum_{j} (-1)^j q^{j(3j+1)/2} \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n}{k+j}$는 $j$를 $-j$로 바꾸면 $f(n, k)$이다. $j(3j+1)/2 + j = 3j(j+1)/2$이므로 둘째 항이 주는 합의 항은
$$
\begin{aligned}
&v_j = (-1)^j q^{(k+1) + 3j(j+1)/2} \\
&\qquad \cdot \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n}{k+j+1}
\end{aligned}
$$
이다. $j$를 $-1 - j$로 바꾸면 $j(j+1)$은 그대로이고 두 q-이항계수는 자리를 바꾸며 부호는 반대가 되므로 $v_{-1-j} = -v_j$이다. $j$에 $-1 - j$를 대응시키는 함수는 $0$ 이상인 정수 전체에서 $-1$ 이하인 정수 전체로 가는 전단사이므로 앞에서와 같이 $v_j$의 합은 $0$이다.

**1의 증명.** $n$에 대한 [[mathematical-induction|귀납법]]으로 모든 정수 $k$에서 $f(n, k) = \genfrac{[}{]}{0pt}{}{n}{k}$임을 보인다. $n = 0$이면 $0$이 아닌 항은 $k - j = k + j = 0$, 곧 $j = k = 0$일 때뿐이고 그때 $1$이다. 그러므로 $f(0, 0) = 1$이고 $k \ne 0$이면 $f(0, k) = 0$이다.

$n$에서 성립한다고 하자. $k < 0$이거나 $k > n + 1$이면 $0 \le k - j \le n + 1$이고 $0 \le k + j \le n + 1$인 $j$가 없으므로(더하면 $0 \le 2k \le 2n + 2$이다) $f(n + 1, k) = 0 = \genfrac{[}{]}{0pt}{}{n+1}{k}$이다. $0 \le k \le n + 1$이라 하자. 첫째 인수를
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{n+1}{k-j} = \genfrac{[}{]}{0pt}{}{n}{k-j} \\
&\quad + q^{n+1-k+j} \genfrac{[}{]}{0pt}{}{n}{k-j-1}
\end{aligned}
$$
로 펼친다. $j(3j-1)/2 + j = j(3j+1)/2$이므로
$$
\begin{aligned}
&f(n+1, k) = \sum_{j \in \mathbb{Z}} (-1)^j q^{j(3j-1)/2} \\
&\qquad \cdot \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n+1}{k+j} \\
&\quad + q^{n+1-k} \sum_{j \in \mathbb{Z}} (-1)^j q^{j(3j+1)/2} \\
&\qquad \cdot \genfrac{[}{]}{0pt}{}{n}{(k-1)-j} \\
&\qquad \cdot \genfrac{[}{]}{0pt}{}{n+1}{(k-1)+j+1}
\end{aligned}
$$
이다. 첫째 합은 $g(n, k) = f(n, k)$이고 둘째 합은 $h(n, k-1) = f(n, k-1)$이다. 귀납 가정과 q-파스칼 등식의 (1)의 (i)에 의해
$$
\begin{aligned}
f(n+1, k) &= \genfrac{[}{]}{0pt}{}{n}{k} + q^{n+1-k} \genfrac{[}{]}{0pt}{}{n}{k-1} \\
&= \genfrac{[}{]}{0pt}{}{n+1}{k}
\end{aligned}
$$
이다.

**나머지의 증명.** (2)와 (3)은 $g(n, k) = f(n, k)$, $h(n, k) = f(n, k)$와 (1)에서 나온다. (4)는 (1)의 왼쪽에서 $j = 0$인 항을 떼고 $j \ge 1$인 항과 $-j$인 항을 더한 것이다. $-j$인 항의 지수는 $j(3j+1)/2 = j(3j-1)/2 + j$이다. $j > n$이면 $k - j$와 $k + j$가 모두 $0$ 이상 $n$ 이하일 수 없으므로(차가 $2j > n$이다) 합은 $j \le n$에서 끝난다. 마지막 문장은 q-이항계수의 (1)의 (ii)이다. 이때 (1)–(3)의 합은 $0$이 아닌 항을 모두 품는 유한집합 위의 합으로 적어 두고 옮긴다.
:::

## 예시와 반례

:::example[$n = 2$, $k = 1$인 경우]
$\genfrac{[}{]}{0pt}{}{2}{1} = 1 + q$입니다. (4)의 왼쪽은 $(1 + q)^2 - q(1 + q) \cdot 1 \cdot 1 = (1 + q)(1 + q - q) = 1 + q$입니다. (2)의 왼쪽에서는 $j = 0$이 $(1 + q)(1 + q + q^2)$을, $j = 1$이 $-q \cdot 1 \cdot (1 + q + q^2)$을, $j = -1$이 $-q^2 \cdot 1 \cdot 1$을 냅니다. 앞의 둘을 더하면 $1 + q + q^2$이고 여기서 $q^2$을 빼면 $1 + q$입니다.
:::

:::example[$Q = 1$인 이항계수의 등식]
$1$에서의 값은 이항계수이므로 (1)은 $\sum_{j \in \mathbb{Z}} (-1)^j C(n, k-j)\, C(n, k+j) = C(n, k)$가 됩니다. $n = 5$, $k = 2$이면 $10 \cdot 10 - 2 \cdot 5 \cdot 10 + 2 \cdot 1 \cdot 5 = 10$입니다.
:::

:::counterexample[지수를 $j^2$으로 바꾸기]
$q$의 지수는 $Q = 1$에서의 등식에는 보이지 않지만 다항식의 등식에서는 중요합니다. (1)의 지수를 $j^2$으로 바꾸고 $n = 2$, $k = 1$을 넣으면 $(1 + q)^2 - 2q = 1 + q^2$이고, $1 + q$가 아닙니다.
:::

## 확인 질문

:::check[$k = n$이면 (1)–(3)은 무엇을 말하는가?]
(1)에서 $n + j \le n$이고 $n - j \le n$이어야 하므로 $j = 0$인 항 $1$만 남습니다. (2)에서는 $j = 0$과 $j = 1$이 남아 $\genfrac{[}{]}{0pt}{}{n+1}{n} - q \genfrac{[}{]}{0pt}{}{n}{n-1}$이고, (3)에서는 $j = 0$만 남아 $\genfrac{[}{]}{0pt}{}{n+1}{n+1} = 1$입니다. (2)의 값이 $1$이라는 것은 $(1 + q + \cdots + q^n) - q(1 + \cdots + q^{n-1}) = 1$입니다.
:::

:::check[증명의 짝짓기에서 스스로와 짝지어지는 항이 없는 까닭은?]
$j = 1 - j$나 $j = -1 - j$이면 $2j = 1$이나 $2j = -1$인데, 이런 정수 $j$는 없습니다. 스스로와 짝지어지는 항이 있다면 그 항은 지워지지 않을 수 있습니다. 그래서 증명은 $j \ge 1$인 것과 $j \le 0$인 것처럼 번호를 둘로 갈라 짝을 맞춥니다.
:::
