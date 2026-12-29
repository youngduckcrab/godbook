---
title: 로저스–라마누잔 항등식의 유한한 꼴
title_en: Finite Forms of the Rogers–Ramanujan Identities
aliases: ["브레수의 항등식", "브레수의 다항식 항등식", "유한 로저스–라마누잔 항등식", "Bressoud's identity", "Bressoud's polynomial identities", "finite Rogers–Ramanujan identities"]
kind: theorem
field: combinatorics
msc: ["11P84", "05A30", "11B65"]
level: undergrad
summary: "q-이항계수에 q의 제곱수 거듭제곱을 곱해 더한 다항식을, 위 번호가 두 배인 q-이항계수의 교대합으로 바꾸는 두 등식을 증명한다. 두 q-이항계수의 곱의 교대합과 q-반데르몽드 등식을 쓰며, 다음 항목에서 극한을 취하면 로저스–라마누잔 항등식이 된다."
requires: [ring, sum-over-a-finite-set-in-an-abelian-group, q-binomial-coefficient, q-vandermonde-identity, cigler-lemma-on-q-binomial-sums]
proof: full
sources:
  - ref: cigler-rogers-ramanujan-polynomial-versions
    loc: "1. Bressoud's identity, p. 1, (8)–(11), p. 3, (12), p. 4"
    checked: original
    note: "(1)이 (11)이고 (2)가 (12)이다. 출처는 (11)을 브레수(Bressoud)의 등식이라 부르고, 앤드루스와 에릭손의 증명을 더 간단하게 한 것이 이 증명이라고 적는다. (1)의 증명은 출처의 (8)–(10)과 같다. 출처는 (2)를 지수가 j(3j − 3)/2 인 합이 q^k 배라는 등식에서 같은 방법으로 얻고, 이 항목은 앞 항목의 (3)에서 얻는다. 출처는 k 와 j 의 범위를 자세히 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\genfrac{[}{]}{0pt}{}{n}{k}$와 그 값은 [[q-binomial-coefficient|q-이항계수]]의 것이다. $n$은 $0$ 이상인 정수이다. $j$가 정수이면 $j(5j-1)/2$와 $j(5j-3)/2$는 $0$ 이상인 정수이다. $\sum_{j \in \mathbb{Z}}$는 $0$이 아닌 항이 유한 개뿐인 합이고, 그런 항의 번호를 모두 품는 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]을 뜻한다. $\mathbb{Z}[q]$에서 다음이 성립한다.

1. (첫째 등식)
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} q^{k^2} \genfrac{[}{]}{0pt}{}{n}{k} \\
   &\quad = \sum_{j \in \mathbb{Z}} (-1)^j q^{j(5j-1)/2} \genfrac{[}{]}{0pt}{}{2n}{n-2j}
   \end{aligned}
   $$
2. (둘째 등식)
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} q^{k^2+k} \genfrac{[}{]}{0pt}{}{n}{k} \\
   &\quad = \sum_{j \in \mathbb{Z}} (-1)^j q^{j(5j-3)/2} \\
   &\qquad\qquad \cdot \genfrac{[}{]}{0pt}{}{2n+1}{n+1-2j}
   \end{aligned}
   $$

$S$가 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $Q \in S$이면, q-이항계수를 $Q$에서의 값으로, $q$를 $Q$로 바꾼 등식이 $S$에서 성립한다.
:::

:::english
$\genfrac{[}{]}{0pt}{}{n}{k}$ and its values are as in the entry on $q$-binomial coefficients. $n$ is an integer with $n \ge 0$. If $j$ is an integer, then $j(5j-1)/2$ and $j(5j-3)/2$ are integers that are at least $0$. $\sum_{j \in \mathbb{Z}}$ denotes a sum with only finitely many nonzero terms, and it means the sum over a finite set containing the indices of all such terms. The following hold in $\mathbb{Z}[q]$.

1. (The first identity)
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} q^{k^2} \genfrac{[}{]}{0pt}{}{n}{k} \\
   &\quad = \sum_{j \in \mathbb{Z}} (-1)^j q^{j(5j-1)/2} \genfrac{[}{]}{0pt}{}{2n}{n-2j}
   \end{aligned}
   $$
2. (The second identity)
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} q^{k^2+k} \genfrac{[}{]}{0pt}{}{n}{k} \\
   &\quad = \sum_{j \in \mathbb{Z}} (-1)^j q^{j(5j-3)/2} \\
   &\qquad\qquad \cdot \genfrac{[}{]}{0pt}{}{2n+1}{n+1-2j}
   \end{aligned}
   $$

If $S$ is a commutative ring with unity (in the sense of the entry on rings) and $Q \in S$, then the identities obtained by replacing the $q$-binomial coefficients by their values at $Q$ and $q$ by $Q$ hold in $S$.
:::

## 직관

왼쪽의 합은 $n$이 커지면 $\sum_{k} \frac{q^{k^2}}{(q; q)_k}$ 모양의 급수로 갑니다. 이 급수에서는 $k$마다 분모가 달라서 하나의 곱으로 묶을 길이 보이지 않습니다. 오른쪽은 다릅니다. $n$이 커지면 $\genfrac{[}{]}{0pt}{}{2n}{n-2j}$는 $j$와 상관없이 모두 같은 급수 $\frac{1}{(q; q)_{\infty}}$로 가므로 분모를 밖으로 꺼낼 수 있습니다. 남는 것은 지수가 이차식인 교대합이고, 그것은 야코비 삼중곱으로 계산됩니다. 이 항목은 그 준비로, 왼쪽을 오른쪽으로 바꿉니다.

바꾸는 방법은 $\genfrac{[}{]}{0pt}{}{n}{k}$를 두 q-이항계수의 곱의 합으로 늘렸다가 $k$에 걸쳐 먼저 더하는 것입니다. $k^2 = (k-j)(k+j) + j^2$이라는 계산이 핵심입니다. $(k-j)(k+j)$는 [[q-vandermonde-identity|q-반데르몽드 등식]]이 요구하는 지수이고, $j^2$은 $k$와 무관하므로 밖으로 나갑니다.

## 증명

:::idea
[[cigler-lemma-on-q-binomial-sums|두 q-이항계수의 곱의 교대합]]의 등식에 $q^{k^2}$이나 $q^{k^2+k}$을 곱해 $k$에 걸쳐 더하고, 합의 순서를 바꾼다.
:::

:::hint
둘째 등식에서는 $k^2 + k = (k - j)(k + j + 1) + j^2 + j$를 쓴다.
:::

:::proof
$\{0, 1, \dots, n\}$에 속하는 $k$와 정수 $j$에 걸친 이중합을 쓴다. $0$이 아닌 항에서는 $0 \le k - j \le n$이므로 $|j| \le n$이다. 따라서 모든 합은 $|j| \le n$인 정수 $j$에 걸친 유한한 합으로 볼 수 있고, 순서를 바꿀 수 있다(유한집합 위의 합의 (9)).

**1의 증명.** 두 q-이항계수의 곱의 교대합의 (1)에 $q^{k^2}$을 곱해 더한다. $j(3j-1)/2 + j^2 = j(5j-1)/2$이고, $0$이 아닌 항에서는 $k - j \ge 0$, $k + j \ge 0$이므로 $(k-j)(k+j) \ge 0$이다. 그러므로
$$
\begin{aligned}
&\sum_{k=0}^{n} q^{k^2} \genfrac{[}{]}{0pt}{}{n}{k} = \sum_{j} (-1)^j q^{j(5j-1)/2} \\
&\qquad \cdot \sum_{k} q^{(k-j)(k+j)} \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n}{k+j}
\end{aligned}
$$
이다. 안의 합에서 $k$는 $0 \le k - j \le n$이고 $0 \le k + j \le n$인 정수 전체이다. 두 부등식을 더하면 $0 \le 2k \le 2n$이므로 $0 \le k \le n$은 저절로 성립한다. $i = k - j$로 쓰면 $k + j = i + 2j$이고, $i$는 $0 \le i \le n$이고 $0 \le i + 2j \le n$인 정수 전체이다. q-반데르몽드 등식의 (3)을 $m = n$, $s = 2j$에 쓰면 안의 합은
$$
\begin{aligned}
&\sum_{i} q^{i(i+2j)} \genfrac{[}{]}{0pt}{}{n}{i} \genfrac{[}{]}{0pt}{}{n}{i+2j} \\
&\quad = \genfrac{[}{]}{0pt}{}{2n}{n+2j}
\end{aligned}
$$
이다. q-이항계수의 (3)(대칭)에 의해 이것은 $\genfrac{[}{]}{0pt}{}{2n}{n-2j}$이다. $|j| > n$이면 $\genfrac{[}{]}{0pt}{}{2n}{n-2j} = 0$이므로 $j$는 모든 정수에 걸쳐도 된다.

**2의 증명.** 두 q-이항계수의 곱의 교대합의 (3)에 $q^{k^2+k}$을 곱해 더한다. $j(3j+1)/2 + j^2 + j = j(5j+3)/2$이고, $0$이 아닌 항에서는 $k - j \ge 0$, $k + j + 1 \ge 0$이다. 그러므로
$$
\begin{aligned}
&\sum_{k=0}^{n} q^{k^2+k} \genfrac{[}{]}{0pt}{}{n}{k} \\
&\quad = \sum_{j} (-1)^j q^{j(5j+3)/2} \\
&\qquad \cdot \sum_{k} q^{(k-j)(k+j+1)} \\
&\qquad\qquad \cdot \genfrac{[}{]}{0pt}{}{n}{k-j} \genfrac{[}{]}{0pt}{}{n+1}{k+j+1}
\end{aligned}
$$
이다. 안의 합에서 $k$는 $0 \le k - j \le n$이고 $0 \le k + j + 1 \le n + 1$인 정수 전체이다. 더하면 $-1 \le 2k \le 2n$이므로 $0 \le k \le n$은 저절로 성립한다. $i = k - j$로 쓰면 $k + j + 1 = i + (2j + 1)$이다. q-반데르몽드 등식의 (3)을 두 위 번호 $n$, $n + 1$과 $s = 2j + 1$에 쓰면 안의 합은 $\genfrac{[}{]}{0pt}{}{2n+1}{n+2j+1}$이다. $j$를 $-j$로 바꾸면 지수는 $j(5j-3)/2$, 부호는 그대로, q-이항계수는 $\genfrac{[}{]}{0pt}{}{2n+1}{n+1-2j}$이 된다. $j > n$이면 $n + 1 - 2j < 0$이고 $j < -n$이면 $n + 1 - 2j > 2n + 1$이므로, 이 q-이항계수는 $|j| > n$에서 $0$이고 $j$는 모든 정수에 걸쳐도 된다.

**마지막 문장.** q-이항계수의 (1)의 (ii)이다.
:::

## 예시와 반례

:::example[$n = 2$인 경우]
(1)의 왼쪽은 $1 + q(1 + q) + q^4 = 1 + q + q^2 + q^4$입니다. 오른쪽에서는 $j = 0$이 $\genfrac{[}{]}{0pt}{}{4}{2} = 1 + q + 2q^2 + q^3 + q^4$을, $j = 1$이 $-q^2 \genfrac{[}{]}{0pt}{}{4}{0} = -q^2$을, $j = -1$이 $-q^3 \genfrac{[}{]}{0pt}{}{4}{4} = -q^3$을 냅니다. 더하면 같은 다항식입니다.

(2)의 왼쪽은 $1 + q^2(1 + q) + q^6$입니다. 오른쪽에서는 $j = 0$이 $\genfrac{[}{]}{0pt}{}{5}{3} = 1 + q + 2q^2 + 2q^3 + 2q^4 + q^5 + q^6$을, $j = 1$이 $-q \genfrac{[}{]}{0pt}{}{5}{1} = -(q + q^2 + q^3 + q^4 + q^5)$을, $j = -1$이 $-q^4 \genfrac{[}{]}{0pt}{}{5}{5} = -q^4$을 냅니다. 더하면 $1 + q^2 + q^3 + q^6$입니다.
:::

:::example[$Q = 1$인 경우]
$1$에서의 값은 이항계수이고 왼쪽은 두 등식 모두 $2^n$입니다. $n = 3$이면 (1)의 오른쪽은 $C(6, 3) - C(6, 1) - C(6, 5) = 20 - 6 - 6 = 8$이고, (2)의 오른쪽은 $C(7, 4) - C(7, 2) - C(7, 6) + C(7, 0) = 35 - 21 - 7 + 1 = 8$입니다.
:::

:::counterexample[$n$이 유한할 때의 곱]
극한에서는 두 합이 무한곱으로 쓰이지만, 유한한 $n$에서도 왼쪽이 $1 - q^i$ 꼴의 곱의 몫이라는 말은 아닙니다. $1 - q^i$는 계수를 거꾸로 적으면 부호만 바뀌므로, 그런 곱의 몫인 다항식도 계수를 거꾸로 적은 것이 원래 것과 같거나 부호만 다릅니다. $n = 2$인 (1)의 $1 + q + q^2 + q^4$은 계수가 $1, 1, 1, 0, 1$이고 거꾸로 적으면 $1, 0, 1, 1, 1$이므로 그런 몫이 아닙니다.
:::

## 확인 질문

:::check[$n = 0$과 $n = 1$에서 두 등식은 무엇인가?]
$n = 0$이면 왼쪽은 $1$입니다. 오른쪽은 $j = 0$인 항만 남아 (1)에서 $\genfrac{[}{]}{0pt}{}{0}{0} = 1$, (2)에서 $\genfrac{[}{]}{0pt}{}{1}{1} = 1$입니다. $n = 1$이면 (1)은 $1 + q = \genfrac{[}{]}{0pt}{}{2}{1}$이고, (2)는 $1 + q^2 = \genfrac{[}{]}{0pt}{}{3}{2} - q \genfrac{[}{]}{0pt}{}{3}{0} = (1 + q + q^2) - q$입니다.
:::

:::check[(2)를 두 q-이항계수의 곱의 교대합의 (1)에서 바로 얻으려 하면 어디서 막히는가?]
(1)에 $q^{k^2+k}$을 곱하면 지수에서 $(k-j)(k+j)$를 떼어 낸 나머지에 $k$가 남습니다. 이 $q^k$은 $j$에 걸친 합 밖으로 나갈 수 없고, 안의 합도 q-반데르몽드 등식의 꼴이 아닙니다. (3)은 둘째 인수의 아래 번호가 $k + j + 1$이어서 $(k-j)(k+j+1) = k^2 + k - j^2 - j$가 $k$를 모두 가져갑니다.
:::
