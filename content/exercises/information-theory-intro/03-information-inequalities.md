---
written_by: Claude
status: reviewed
sources:
  - ref: galvin-entropy-and-counting
    loc: "4.1절 Introduction to the problem (pp.14–15), 4.3절의 Theorem 4.1의 증명 (p.16) — 문제 '변의 개수로 어림한 삼각형의 개수'의 1과 같은 발상(출처는 삼각형을 그래프에 넣는 단사의 개수를 4.1절에서 차수로 어림하고, 4.3절에서 일반의 그래프를 시어러 보조정리로 다룬다)"
added: 2026-12-23
---

이 파일에서 확률변수와 함수는 이산 확률공간 위에 있고 값 전체의 집합이 유한집합이다.

:::exercise[세 점 위의 두 분포를 두 점씩 묶기]
$A = \{1, 2, 3\}$이고 $p = (\frac{1}{2}, \frac{1}{4}, \frac{1}{4})$, $q = (\frac{1}{4}, \frac{1}{4}, \frac{1}{2})$이라 하자.

1. $\operatorname{D}(p \,\|\, q)$를 구하라.
2. $A$의 두 점을 한 점으로 묶는 방법은 셋이다. 방법마다 묶은 뒤의 상대 엔트로피를 구하고, 1의 값 이하인 것을 확인하라. 등호가 성립하는 것이 있는가?
3. $\sum_{a \in A} |p(a) - q(a)|$와, 사건 $G \subseteq A$에서의 두 확률의 차의 절댓값의 최댓값을 구하고, [[pinsker-inequality|핀스커 부등식]]의 (3)의 부등식을 확인하라.
:::

:::solution
**1.**
$$
\begin{aligned}
\operatorname{D}(p \,\|\, q) &= \tfrac{1}{2}\ln 2 + \tfrac{1}{4}\ln 1 + \tfrac{1}{4}\ln\tfrac{1}{2} \\
&= \tfrac{1}{4}\ln 2
\end{aligned}
$$
이다.

**2.** 묶은 점의 확률을 앞에 적는다.

- $1$과 $3$을 묶으면 두 분포가 모두 $(\frac{3}{4}, \frac{1}{4})$이고 상대 엔트로피는 $0$이다.
- $1$과 $2$를 묶으면 $(\frac{3}{4}, \frac{1}{4})$과 $(\frac{1}{2}, \frac{1}{2})$이고
  $$
  \tfrac{3}{4}\ln\tfrac{3}{2} + \tfrac{1}{4}\ln\tfrac{1}{2} = \tfrac{3}{4}\ln 3 - \ln 2
  $$
  이다.
- $2$와 $3$을 묶으면 $(\frac{1}{2}, \frac{1}{2})$과 $(\frac{3}{4}, \frac{1}{4})$이고
  $$
  \tfrac{1}{2}\ln\tfrac{2}{3} + \tfrac{1}{2}\ln 2 = \tfrac{1}{2}\ln\tfrac{4}{3}
  $$
  이다.

첫째는 $\frac{1}{4}\ln 2$보다 작다. 둘째는 $27 < 32$이므로 $3\ln 3 < 5\ln 2$이고, $4$로 나누어 $\ln 2$를 빼면 $\frac{3}{4}\ln 3 - \ln 2 < \frac{1}{4}\ln 2$이다. 셋째는 $\frac{16}{9} < 2$이므로 $2\ln\frac{4}{3} < \ln 2$이고 $\frac{1}{2}\ln\frac{4}{3} < \frac{1}{4}\ln 2$이다. 등호가 성립하는 것은 없다. [[monotonicity-of-relative-entropy|상대 엔트로피의 볼록성과 단조성]]의 (1)에 의하면 등호가 성립하려면 묶이는 두 점에서 $p(a)/q(a)$가 같아야 하는데, 이 비는 차례로 $2, 1, \frac{1}{2}$로 모두 다르다.

**3.** 차의 절댓값의 합은 $\frac{1}{4} + 0 + \frac{1}{4} = \frac{1}{2}$이다. 핀스커 부등식의 (3)에 의해 사건의 확률의 차는 $\frac{1}{4}$ 이하이고 $G = \{1\}$에서 $\frac{1}{2} - \frac{1}{4} = \frac{1}{4}$이므로 최댓값은 $\frac{1}{4}$이다. 남은 부등식은 $\frac{1}{4} \le \sqrt{\frac{1}{8}\ln 2}$이고, 제곱하면 $\frac{1}{16} \le \frac{1}{8}\ln 2$, 곧 $\ln 2 \ge \frac{1}{2}$이다. [[x-log-x-function|함수 −x ln x]]의 (6)에서 $x = 1$, $y = \frac{1}{2}$로 두면 $0 \le \ln 2 - \frac{1}{2}$이므로 성립한다.
:::

:::exercise[1024가지 가운데 하나를 16가지 값으로 맞히기]
$A$가 원소가 $1024$개인 집합이고 $X$는 $A$ 위의 균등 분포를 따른다고 하자. $Y$는 서로 다른 값을 $16$개 이하로 갖는 함수이고, $X$를 $Y$의 함수 $\hat{X} = g(Y)$로 추측한다. 틀릴 확률을 $\eta = P(\{X \ne \hat{X}\})$로 쓴다.

1. 파노 부등식으로 $\eta \ge \frac{1}{2}$임을 보여라.
2. 경우를 직접 세어 $\eta \ge \frac{63}{64}$임을 보여라.
3. 2의 등호가 성립하는 $Y$와 $g$가 있음을 보여라.
:::

:::solution
**1.** [[mutual-information|상호정보량]]의 (4)와 [[bounds-of-entropy|엔트로피의 범위]]의 (2)에 의해 $\operatorname{I}(X; Y) \le \operatorname{H}(Y) \le \ln 16 = 4\ln 2$이다. $\ln|A| = 10\ln 2$이므로 [[fano-inequality|파노 부등식]]의 (5)에 의해
$$
\eta \ge 1 - \frac{4\ln 2 + \ln 2}{10\ln 2} = \frac{1}{2}
$$
이다.

**2.** $\hat{X} = g(Y)$의 값은 $16$개 이하이다. 그 값 전체의 집합을 $A'$이라 하면, $X = \hat{X}$일 때 $X \in A'$이다. 따라서
$$
1 - \eta \le P(X \in A') \le \frac{16}{1024} = \frac{1}{64}
$$
이다.

**3.** $A = \{1, \dots, 1024\}$로 보아도 된다. $Y = \min\{X, 16\}$이라 하고 $1 \le y \le 16$인 정수 $y$에서 $g(y) = y$라 하자. $Y$의 값은 $16$개이고, $X = g(Y)$인 것은 정확히 $X \le 16$일 때이므로 $1 - \eta = \frac{16}{1024} = \frac{1}{64}$이다.
:::

:::exercise[드문 사건의 확률이 커질 수 있는 정도]
$A$가 공집합이 아닌 유한집합이고 $p, q \in \operatorname{PM}(A)$이며 $p$가 $q$로 지배된다고 하자. $G \subseteq A$에 대하여 $p(G) = \sum_{a \in G} p(a)$, $q(G) = \sum_{a \in G} q(a)$로 쓰고 $q(G) > 0$이라 하자.

1. 다음 부등식을 보여라.
   $$
   \operatorname{D}(p \,\|\, q) \ge p(G)\ln\frac{1}{q(G)} - \ln 2
   $$
2. $\operatorname{D}(p \,\|\, q) \le 2\ln 2$이고 $q(G) = \frac{1}{1024}$이면 $p(G) \le \frac{3}{10}$임을 보여라.
3. 2의 가정에서 [[pinsker-inequality|핀스커 부등식]]의 (3)만 쓰면 $p(G)$의 어떤 위 끝을 얻는가? $\frac{3}{10}$과 견주어라.
:::

:::solution
**1.** $a \in G$이면 $\varphi(a) = 1$, 아니면 $\varphi(a) = 0$인 함수 $\varphi : A \to \{0, 1\}$로 묶은 두 분포를 $p'$, $q'$이라 하면 $p'(1) = p(G)$, $q'(1) = q(G)$이다. [[monotonicity-of-relative-entropy|상대 엔트로피의 볼록성과 단조성]]의 (1)에 의해 $p'$은 $q'$으로 지배되고 $\operatorname{D}(p \,\|\, q) \ge \operatorname{D}(p' \,\|\, q')$이다. [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (2)에 의해
$$
\begin{aligned}
&\operatorname{D}(p' \,\|\, q') \\
&\quad = -\operatorname{H}(p') - \sum_{b \in \operatorname{supp} p'} p'(b)\ln q'(b)
\end{aligned}
$$
이다. 이 합에서 $b = 1$인 항은 $-p(G)\ln q(G)$이고($p(G) = 0$이어서 항이 없으면 이 수도 $0$이다), $b = 0$인 항은 있다면 $q'(0) \le 1$이므로 $-p'(0)\ln q'(0) \ge 0$이다. [[bounds-of-entropy|엔트로피의 범위]]의 (2)에 의해 $\operatorname{H}(p') \le \ln 2$이므로
$$
\operatorname{D}(p' \,\|\, q') \ge -\ln 2 - p(G)\ln q(G)
$$
이고, 이것이 바라는 부등식이다.

**2.** $\ln\frac{1}{q(G)} = 10\ln 2$이므로 1에 의해 $2\ln 2 \ge 10\,p(G)\ln 2 - \ln 2$이고 $p(G) \le \frac{3}{10}$이다.

**3.** 핀스커 부등식의 (3)은
$$
p(G) \le \frac{1}{1024} + \sqrt{\ln 2}
$$
를 준다. [[x-log-x-function|함수 −x ln x]]의 (6)에서 $x = 1$, $y = \frac{1}{2}$로 두면 $\ln 2 \ge \frac{1}{2}$이므로, 오른쪽은 $\sqrt{\frac{1}{2}}$보다 크고 따라서 $\frac{7}{10}$보다 크다. 따라서 이 위 끝은 $\frac{3}{10}$보다 훨씬 약하다. 소수로는 약 $0.834$이다.
:::

:::exercise[이항계수를 위쪽에서 더한 합]
$n$은 자연수이고 $k$는 정수이다.

1. $n \le 2k \le 2n$이면
   $$
   \sum_{i=k}^{n} C(n, i) \le \exp\bigl(n\operatorname{h}(k/n)\bigr)
   $$
   임을 보여라.
2. [[binomial-sum-entropy-bound|이항계수의 부분합과 이진 엔트로피]]의 (1)에서 가정 $2k \le n$을 $k \le n$으로 바꾸면 부등식이 깨질 수 있음을 $n = 3$, $k = 2$에서 확인하라.
:::

:::solution
**1.** $j = n - k$로 두면 $0 \le 2j = 2n - 2k \le n$이다. [[binomial-coefficient|이항계수]]의 (3)에 의해 $C(n, i) = C(n, n - i)$이고, $i$가 $k$부터 $n$까지 움직이면 $n - i$는 $0$부터 $j$까지 한 번씩 움직이므로
$$
\begin{aligned}
\sum_{i=k}^{n} C(n, i) &= \sum_{i=0}^{j} C(n, i) \\
&\le \exp\bigl(n\operatorname{h}(j/n)\bigr)
\end{aligned}
$$
이다. 부등호는 이항계수의 부분합과 이진 엔트로피의 (1)이다. $\frac{j}{n} = 1 - \frac{k}{n}$이므로 [[binary-entropy-function|이진 엔트로피 함수]]의 (1)에 의해 $\operatorname{h}(j/n) = \operatorname{h}(k/n)$이다.

**2.** 왼쪽은 $C(3, 0) + C(3, 1) + C(3, 2) = 1 + 3 + 3 = 7$이다. 오른쪽은
$$
\begin{aligned}
3\operatorname{h}(\tfrac{2}{3}) &= 2\ln\tfrac{3}{2} + \ln 3 \\
&= \ln\tfrac{27}{4}
\end{aligned}
$$
이므로 $\exp(3\operatorname{h}(\frac{2}{3})) = \frac{27}{4}$이다. $7 > \frac{27}{4}$이므로 부등식이 성립하지 않는다.
:::

:::exercise[가운데가 좁은 전달 과정]
$X$, $Y$, $Z$, $W$는 같은 이산 확률공간 위의 함수이고
$$
\begin{gathered}
\operatorname{I}(X; Z \mid Y) = 0, \\
\operatorname{I}((X, Y); W \mid Z) = 0
\end{gathered}
$$
이라 하자.

1. $\operatorname{I}(X; W \mid Z) = 0$이고 $\operatorname{I}(X; W) \le \operatorname{I}(X; Z) \le \operatorname{I}(Y; Z)$임을 보여라.
2. $k$가 자연수이고 $Z$가 값을 $k$개 이하로 가지면 $\operatorname{I}(X; W) \le \ln k$임을 보여라.
3. 2에 더해 $X$가 원소를 $2$개 이상 갖는 유한집합 $A$ 위의 균등 분포를 따른다고 하자. $W$의 함수로 $X$를 추측할 때 틀릴 확률 $\eta$가
   $$
   \eta \ge 1 - \frac{\ln k + \ln 2}{\ln|A|}
   $$
   를 만족함을 보여라.
:::

:::solution
**1.** [[conditional-mutual-information|조건부 상호정보량과 강한 준가법성]]의 (1)의 대칭과 (4)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{I}(X; W \mid Z) \\
&\quad = \operatorname{H}(W \mid Z) - \operatorname{H}(W \mid X, Z), \\
&\operatorname{I}((X, Y); W \mid Z) \\
&\quad = \operatorname{H}(W \mid Z) - \operatorname{H}(W \mid (X, Y), Z)
\end{aligned}
$$
이다. $(X, Z)$는 $((X, Y), Z)$의 함수이므로 같은 항목의 (4)의 (ii)에 의해 $\operatorname{H}(W \mid (X, Y), Z) \le \operatorname{H}(W \mid X, Z)$이다. 따라서
$$
\begin{aligned}
0 &\le \operatorname{I}(X; W \mid Z) \\
&\le \operatorname{I}((X, Y); W \mid Z) = 0
\end{aligned}
$$
이다. [[data-processing-inequality|자료 처리 부등식]]의 (1)을 $X$, $Z$, $W$에 쓰면 $\operatorname{I}(X; W) \le \operatorname{I}(X; Z)$이고, $X$, $Y$, $Z$에 쓰면 $\operatorname{I}(X; Z) \le \operatorname{I}(Y; Z)$이다.

**2.** 1과 [[mutual-information|상호정보량]]의 (4), [[bounds-of-entropy|엔트로피의 범위]]의 (2)에 의해
$$
\operatorname{I}(X; W) \le \operatorname{I}(X; Z) \le \operatorname{H}(Z) \le \ln k
$$
이다.

**3.** [[fano-inequality|파노 부등식]]의 (5)를 관측한 값 $W$에 쓰고 2를 넣으면 된다.
:::

:::exercise[변의 개수로 어림한 삼각형의 개수]
$G = (V, E)$가 [[graph|그래프]]이고 변의 개수가 $m \ge 1$이라 하자. 원소가 셋인 $V$의 부분집합 가운데 서로 다른 두 원소가 늘 $G$에서 인접하는 것을 이 문제에서 삼각형이라 부르고, 그 개수를 $T$라 한다.

1. [[projection-inequality-from-entropy|사영의 크기와 엔트로피]]를 써서 $9T^2 \le 2m^3$임을 보여라.
2. 변이 $10$개인 그래프에서 1이 주는 $T$의 위 끝을 구하고, 원소가 다섯인 집합 위의 완전그래프의 $T$와 견주어라.
:::

:::solution
**1.** 어느 두 성분도 서로 다르고 인접하는 $(x_1, x_2, x_3) \in V^3$ 전체의 집합을 $S$라 하자. 삼각형 하나는 그 세 꼭짓점을 늘어놓는 $3! = 6$가지 방법으로 $S$의 원소 여섯 개를 주고, $S$의 원소마다 성분들의 집합이 삼각형 하나이므로 $|S| = 6T$이다. $i \in \{1, 2, 3\}$에 대하여 $S$의 원소에서 $i$번째 성분을 지운 것은 인접하는 두 꼭짓점의 순서쌍이고, 변 하나가 그런 순서쌍을 두 개 주므로 그런 것은 $2m$개 이하이다. 사영의 크기와 엔트로피의 (2)를 $n = 3$으로 쓰면
$$
\begin{gathered}
(6T)^2 = |S|^2 \le (2m)^3, \\
36T^2 \le 8m^3
\end{gathered}
$$
이고, $4$로 나누면 $9T^2 \le 2m^3$이다.

**2.** $m = 10$이면 $9T^2 \le 2000$이다. $9 \cdot 14^2 = 1764$, $9 \cdot 15^2 = 2025$이므로 $T \le 14$이다. 원소가 다섯인 집합 위의 완전그래프는 변이 $C(5, 2) = 10$개이고, 원소가 셋인 부분집합이 모두 삼각형이므로 $T = C(5, 3) = 10$이다. 이 그래프에서는 위 끝 $14$에 닿지 않는다.
:::

:::exercise[큰 집합의 자리마다의 1의 비율]
$n$이 자연수이고 $S$가 길이 $n$인 $0$·$1$ 열로 이루어진 공집합이 아닌 집합이라 하자. $1 \le i \le n$마다 $S$의 원소 가운데 $i$번째 자리가 $1$인 것의 비율을 $p_i$라 한다.

1. $\ln|S| \le \sum_{i=1}^{n} \operatorname{h}(p_i)$임을 보여라.
2. $0 \le t \le 1$이면 $\operatorname{h}(t) \le \ln 2 - 2(t - \frac{1}{2})^2$임을 [[pinsker-inequality|핀스커 부등식]]으로 보여라.
3. $|S| \ge 2^{n-1}$이면 $|p_i - \frac{1}{2}| \le \sqrt{\dfrac{\ln 2}{2n}}$인 $i$가 있음을 보여라.
4. 3의 결론에서 "$i$가 있다"를 "모든 $i$에서 성립한다"로 바꿀 수 있는가?
:::

:::solution
**1.** $S$ 위의 균등 확률공간에서 $X_i(s) = s(i)$라 하자. $X_1, \dots, X_n$의 결합 함수는 $S$의 원소를 그대로 돌려주므로 $\operatorname{H}(X_1, \dots, X_n) = \ln|S|$이다. $X_i$는 $1$을 확률 $p_i$로, $0$을 확률 $1 - p_i$로 가지므로 [[binary-entropy-function|이진 엔트로피 함수]]의 (2)의 (i)에 의해 $\operatorname{H}(X_i) = \operatorname{h}(p_i)$이다. [[conditioning-reduces-entropy|조건을 걸면 엔트로피는 커지지 않는다]]의 (3)을 쓰면 된다.

**2.** $\{0, 1\}$ 위에서 $p(1) = t$, $p(0) = 1 - t$인 $p$와 균등 분포 $q$를 견준다. $\sum_a |p(a) - q(a)| = 2|t - \frac{1}{2}|$이므로 핀스커 부등식의 (2)와 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (3)에 의해
$$
\begin{aligned}
4\bigl(t - \tfrac{1}{2}\bigr)^2 &\le 2\operatorname{D}(p \,\|\, q) \\
&= 2\bigl(\ln 2 - \operatorname{h}(t)\bigr)
\end{aligned}
$$
이다. $2$로 나누어 옮기면 된다.

**3.** 1과 2에 의해
$$
2\sum_{i=1}^{n}\bigl(p_i - \tfrac{1}{2}\bigr)^2 \le n\ln 2 - \ln|S|
$$
이고, $|S| \ge 2^{n-1}$이면 오른쪽은 $\ln 2$ 이하이다. 모든 $i$에서 $(p_i - \frac{1}{2})^2 > \frac{\ln 2}{2n}$이면 왼쪽이 $\ln 2$보다 커서 모순이다. 따라서 $(p_i - \frac{1}{2})^2 \le \frac{\ln 2}{2n}$인 $i$가 있다.

**4.** 바꿀 수 없다. $n = 2$이고 $S = \{(1, 0), (1, 1)\}$이면 $|S| = 2 = 2^{n-1}$이지만 $p_1 = 1$이고 $|p_1 - \frac{1}{2}| = \frac{1}{2}$이다. [[x-log-x-function|함수 −x ln x]]의 (6)에서 $x = 1$, $y = 2$로 두면 $\ln 2 < 1$이므로 $\sqrt{\frac{\ln 2}{4}} < \frac{1}{2}$이다.
:::
