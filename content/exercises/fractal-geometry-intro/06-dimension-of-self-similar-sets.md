---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[지수를 풀어 차원 구하기]
다음 끌개의 하우스도르프 차원과 상자 차원을 구하라.

1. $b = 5$이고 $D$가 $p + q$가 짝수인 $(p, q)$($0 \le p, q \le 4$) 전체의 집합일 때의 격자 집합 $K_D \subseteq \mathbb{R}^2$. 이 집합은 부피가 $0$인가?
2. $\mathbb{R}$의 세 사상 $f_1(x) = \dfrac{x}{4}$, $f_2(x) = \dfrac{x}{16} + \dfrac12$, $f_3(x) = \dfrac{x + 3}{4}$의 끌개. 이 집합은 완전 비연결인가?
:::

:::solution
**1.** $p$, $q$가 모두 짝수인 것이 $3 \cdot 3 = 9$개, 모두 홀수인 것이 $2 \cdot 2 = 4$개이므로 $D$의 원소는 $13$개이다. [[dimensions-of-self-similar-examples]]의 (1)에 의해 두 차원은 모두
$$
\frac{\ln 13}{\ln 5} = 1.593\cdots
$$
이다. $13 < 25$이므로 [[digit-sets-as-attractors]]의 (7)에 의해 $K_D$는 부피가 $0$이다.

**2.** $V = (0, 1)$로 두면 $f_1(V) = \left(0, \frac14\right)$, $f_2(V) = \left(\frac12, \frac9{16}\right)$, $f_3(V) = \left(\frac34, 1\right)$은 $V$에 포함되고 어느 둘도 서로소이다. 따라서 [[open-set-condition]]이 성립하고, [[moran-hutchinson-theorem]]의 (2)에 의해 두 차원은 지수 $s$와 같다. 지수의 방정식은 $2 \cdot 4^{-s} + 16^{-s} = 1$이다. $y = 4^{-s} > 0$으로 두면
$$
y^2 + 2y = 1, \qquad y = \sqrt2 - 1
$$
이다. $\frac{1}{\sqrt2 - 1} = \sqrt2 + 1$이므로
$$
s = \frac{\ln(1 + \sqrt2)}{\ln 4} = 0.635\cdots
$$
이다. $s < 1$이므로 모란–허친슨 정리의 (4)의 (ii)에 의해 끌개는 완전 비연결이다.
:::

:::exercise[조각 하나만 더 잘게 나누기]
$f_1, \dots, f_N$은 닮음비 $r_1, \dots, r_N$이 모두 $1$보다 작은 $\mathbb{R}^n$의 닮음사상이고 $V$로 열린집합 조건을 만족한다. $K$는 그 끌개이고 $s$는 지수이다. $f_N$을 빼고 그 자리에 $f_{N1}, f_{N2}, \dots, f_{NN}$을 넣은 $2N - 1$개의 사상
$$
f_1, \dots, f_{N-1},\ f_{N1}, \dots, f_{NN}
$$
을 생각하자.

1. 이 사상들의 끌개도 $K$이고, 닮음비들의 지수도 $s$이며, 같은 $V$로 열린집합 조건을 만족함을 보여라.
2. $\mathbb{R}$의 세 사상 $\dfrac{x}{3}$, $\dfrac{x + 6}{9}$, $\dfrac{x + 8}{9}$의 끌개를 구하라.
:::

:::solution
**1.** 새 축소사상계를 $\mathbf{g}$라 하자. [[similarity-of-rn]]의 (2)에 의해 $f_{Nj} = f_N \circ f_j$는 닮음비가 $r_N r_j < 1$인 닮음사상이다.

*끌개.* $K = f_1(K) \cup \dots \cup f_N(K)$이므로
$$
\begin{aligned}
\bigcup_{j=1}^{N} f_{Nj}(K) &= f_N\Bigl(\bigcup_{j=1}^{N} f_j(K)\Bigr) \\
&= f_N(K)
\end{aligned}
$$
이다. 따라서 $\operatorname{Hut}_{\mathbf{g}}(K) = f_1(K) \cup \dots \cup f_{N-1}(K) \cup f_N(K) = K$이다. $K$는 공집합이 아닌 콤팩트 집합이므로 [[attractor-of-an-iterated-function-system]]의 (1)의 유일성에 의해 $\mathbf{g}$의 끌개는 $K$이다.

*지수.* $\sum_{i=1}^{N} r_i^s = 1$이므로
$$
\begin{aligned}
&\sum_{i=1}^{N-1} r_i^s + \sum_{j=1}^{N} (r_N r_j)^s \\
&\quad = \sum_{i=1}^{N-1} r_i^s + r_N^s \cdot 1 = 1
\end{aligned}
$$
이고, [[similarity-exponent]]의 (1)의 (i)에 의해 지수는 $s$ 하나뿐이다.

*열린집합 조건.* $f_{Nj}(V) \subseteq f_N(V) \subseteq V$이다. $i < N$이면 $f_i(V) \cap f_{Nj}(V) \subseteq f_i(V) \cap f_N(V) = \emptyset$이다. $j \ne l$이면 $f_N$이 단사이므로 $f_{Nj}(V) \cap f_{Nl}(V) = f_N(f_j(V) \cap f_l(V)) = \emptyset$이다. 나머지 $f_i(V)$, $f_{i'}(V)$($i, i' < N$, $i \ne i'$)는 처음부터 서로소이다. $N = 1$이면 $\mathbf{g}$의 사상은 $f_{11}$ 하나이고 위의 논증은 그대로 성립한다. 이때 $s = 0$이다.

**2.** $f_1(x) = \frac{x}{3}$, $f_2(x) = \frac{x+2}{3}$의 끌개는 자릿수로 정한 집합의 (4)에 의해 칸토어의 삼분 집합이다([[digit-sets-as-attractors]]).
$$
\begin{aligned}
f_{21}(x) &= \tfrac13\left(\tfrac{x}{3} + 2\right) = \tfrac{x+6}{9}, \\
f_{22}(x) &= \tfrac13\left(\tfrac{x+2}{3} + 2\right) = \tfrac{x+8}{9}
\end{aligned}
$$
이므로 문제의 세 사상은 $f_1$, $f_{21}$, $f_{22}$이다. 두 사상 $f_1$, $f_2$는 $(0, 1)$로 열린집합 조건을 만족하므로([[open-set-condition]]의 (8)의 (i)), 1을 $\mathbb{R}^1$로 옮겨 쓰면(열린집합 조건의 (1)) 끌개는 칸토어의 삼분 집합이다. 지수의 방정식 $3^{-s} + 2 \cdot 9^{-s} = 1$의 해가 $3^{-s} = \frac12$, 곧 $s = \frac{\ln 2}{\ln 3}$인 것과도 맞는다.
:::

:::exercise[횔더 사상이 채울 수 있는 집합]
$n$은 자연수이고 $L$, $\eta$는 양의 실수이다. $E \subseteq \mathbb{R}$이고 $g : E \to \mathbb{R}^n$이 서로 다른 모든 $x, y \in E$에서 $\lVert g(x) - g(y) \rVert \le L|x - y|^{\eta}$을 만족한다고 하자.

1. $E = [0, 1]$, $n = 2$이고 $g([0, 1])$이 어떤 시에르핀스키 삼각형을 포함하면 $\eta \le \dfrac{\ln 2}{\ln 3}$임을 보여라.
2. $E = [0, 1]$이고 $g([0, 1])$의 내부가 공집합이 아니면 $\eta \le \dfrac1n$임을 보여라.
3. $C$가 칸토어의 삼분 집합일 때, 항이 $0$이나 $1$인 수열 $(a_i)$에 대하여
   $$
   h\Bigl(\sum_{i=1}^{\infty} 2a_i 3^{-i}\Bigr) = \sum_{i=1}^{\infty} a_i 2^{-i}
   $$
   으로 정한 $h : C \to \mathbb{R}$는 $h(C) = [0, 1]$이고 $L = 2$, $\eta = \dfrac{\ln 2}{\ln 3}$인 횔더 부등식을 만족함을 보여라. 또 $C$에서 $[0, 1]$ 위로 가는 사상이 더 큰 $\eta$로 이 부등식을 만족할 수는 없음을 보여라.
:::

:::solution
[[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (1)의 (iii)에 의해
$$
\dim_{\mathrm H} g(E) \le \frac{1}{\eta} \dim_{\mathrm H} E \qquad (*)
$$
이다. $\dim_{\mathrm H} [0, 1] = 1$이다([[hausdorff-measure-and-volume|하우스도르프 측도: 길이·부피와의 비교]]의 (1)).

**1.** [[dimensions-of-self-similar-examples]]의 (2)와 [[hausdorff-dimension]]의 (3)의 (i), $(*)$에 의해 $\frac{\ln 3}{\ln 2} \le \dim_{\mathrm H} g([0, 1]) \le \frac1\eta$이므로 $\eta \le \frac{\ln 2}{\ln 3}$이다.

**2.** 하우스도르프 측도: 길이·부피와의 비교의 (5)에 의해 $\dim_{\mathrm H} g([0, 1]) = n$이므로 $(*)$에 의해 $n \le \frac1\eta$이다.

**3.** $s = \frac{\ln 2}{\ln 3}$로 둔다. [[digit-sets-as-attractors]]의 (4)와 (1)에 의해 $C$의 점은 모두 $\sum 2a_i 3^{-i}$의 꼴이고, 아래의 $(**)$에서 보듯 수열 $(a_i)$는 점에서 하나로 정해지므로 $h$는 잘 정해진다. 같은 항목의 (2)를 $b = 2$에 쓰면 $h(C) = [0, 1]$이다.

$x = \sum 2a_i 3^{-i}$, $y = \sum 2a'_i 3^{-i}$이고 두 수열이 처음으로 다른 자리를 $m$이라 하자. $m$째 자리의 차는 $2 \cdot 3^{-m}$이고 그 뒤의 자리들의 차의 합은 절댓값이 $\sum_{i > m} 2 \cdot 3^{-i} = 3^{-m}$ 이하이므로
$$
|x - y| \ge 3^{-m} \qquad (**)
$$
이다. 특히 $x \ne y$이다. 한편
$$
\begin{aligned}
&|h(x) - h(y)| \\
&\quad \le \sum_{i=m}^{\infty} 2^{-i} = 2 \cdot 2^{-m} \\
&\quad = 2\,(3^{-m})^s \le 2|x - y|^s
\end{aligned}
$$
이다. $3^s = 2$를 썼다.

마지막으로 $g : C \to \mathbb{R}$가 $\eta$로 부등식을 만족하고 $g(C) = [0, 1]$이면 $(*)$와 자기닮음 집합의 차원의 예의 (1)에 의해 $1 \le \frac{s}{\eta}$, 곧 $\eta \le s$이다.
:::

:::exercise[숫자를 더한 집합]
$b = 5$이고 $E = K_{\{0, 1\}}$이라 하자. $\lambda \in \{1, 2\}$에 대하여
$$
E + \lambda E = \{x + \lambda y : x, y \in E\}
$$
로 둔다.

1. $E + E$와 $E + 2E$를 자릿수로 정한 집합 $K_D$의 꼴로 나타내라.
2. $\dim_{\mathrm H} E$, $\dim_{\mathrm H}(E + E)$, $\dim_{\mathrm H}(E + 2E)$를 구하고 $2\dim_{\mathrm H} E$와 비교하라.
3. $b$를 $2$ 이상의 정수로 바꾸어 $E = K_{\{0, 1\}}$이라 하자. $\alpha < \beta$인 실수 $\alpha$, $\beta$가 있어 $[\alpha, \beta] \subseteq E + 2E$이면 $b \le 4$임을 보여라.
:::

:::solution
**1.** [[digit-sets-as-attractors]]의 (1)에 의해 $E$의 원소는 $p_k \in \{0, 1\}$인 $\sum p_k 5^{-k}$이다. $x = \sum p_k 5^{-k}$, $y = \sum q_k 5^{-k}$이면
$$
x + \lambda y = \sum_{k=1}^{\infty} (p_k + \lambda q_k) 5^{-k}
$$
이다. $p_k$와 $q_k$는 자리마다 따로 고를 수 있고, $p + q$($p, q \in \{0, 1\}$)의 값 전체는 $\{0, 1, 2\}$, $p + 2q$의 값 전체는 $\{0, 1, 2, 3\}$이다. 합이 $d_k$인 $(p_k, q_k)$는 자리마다 정해진 규칙(예컨대 $q_k$가 가장 작은 것)으로 고르면 된다. 따라서
$$
\begin{aligned}
E + E &= K_{\{0, 1, 2\}}, \\
E + 2E &= K_{\{0, 1, 2, 3\}}
\end{aligned}
$$
이다.

**2.** [[dimensions-of-self-similar-examples]]의 (1)에 의해
$$
\begin{aligned}
\dim_{\mathrm H} E &= \tfrac{\ln 2}{\ln 5} = 0.430\cdots, \\
\dim_{\mathrm H}(E + E) &= \tfrac{\ln 3}{\ln 5} = 0.682\cdots, \\
\dim_{\mathrm H}(E + 2E) &= \tfrac{\ln 4}{\ln 5} = 0.861\cdots
\end{aligned}
$$
이다. $2\dim_{\mathrm H} E = \frac{\ln 4}{\ln 5}$이므로 $E + 2E$의 차원은 이것과 같고 $E + E$의 차원은 이것보다 작다. $E + E$에서는 $0 + 1 = 1 + 0$이어서 서로 다른 두 쌍이 같은 숫자를 주기 때문이다.

**3.** $b \ge 5$라 하자. 1의 계산은 $5$를 $b$로 바꾸어도 그대로이고 $\{0, 1, 2, 3\} \subseteq \{0, \dots, b - 1\}$이므로 $E + 2E = K_{\{0, 1, 2, 3\}}$이다. 그 차원은 $\frac{\ln 4}{\ln b} < 1$이다. $\alpha < \beta$이면 $\dim_{\mathrm H} [\alpha, \beta] = 1$이므로([[hausdorff-measure-and-volume|하우스도르프 측도: 길이·부피와의 비교]]의 (1)) [[hausdorff-dimension]]의 (3)의 (i)에 의해 $[\alpha, \beta]$는 $E + 2E$의 부분집합이 아니다. 따라서 그런 구간이 있으면 $b \le 4$이다.
:::

:::exercise[쓸데없는 사상을 하나 더 넣으면]
$\mathbb{R}$에서 $f_1(x) = \dfrac{x}{3}$, $f_2(x) = \dfrac{x}{9}$, $f_3(x) = \dfrac{x + 2}{3}$이라 하고, 끌개를 $K$, 지수를 $s$라 하자.

1. $K$를 구하고 $s$와 $\dim_{\mathrm H} K$를 비교하라.
2. $\mathscr{H}^s(K)$를 구하고, 세 사상이 어떤 $V$로도 열린집합 조건을 만족하지 않음을 보여라.
3. $u = 2$, $v = 11$에 겹치는 자기닮음 집합의 (3)을 써서 얻는 상한 $s'$이 $\dim_{\mathrm H} K$보다 큼을 보여라.
:::

:::solution
**1.** $C$를 칸토어의 삼분 집합이라 하자. [[digit-sets-as-attractors]]의 (4)에 의해 $C = f_1(C) \cup f_3(C)$이다. $f_2 = f_1 \circ f_1$이므로 $f_2(C) = f_1(f_1(C)) \subseteq f_1(C)$이다. 따라서 $f_1(C) \cup f_2(C) \cup f_3(C) = C$이고, [[attractor-of-an-iterated-function-system]]의 (1)에 의해 $K = C$이다. $\dim_{\mathrm H} K = \frac{\ln 2}{\ln 3} = 0.630\cdots$이다([[dimensions-of-self-similar-examples]]의 (1)).

지수의 방정식은 $2 \cdot 3^{-s} + 9^{-s} = 1$이다. $y = 3^{-s}$이면 $y^2 + 2y = 1$이고 $y = \sqrt2 - 1$이므로
$$
s = \frac{\ln(1 + \sqrt2)}{\ln 3} = 0.802\cdots
$$
이다. $1 + \sqrt2 > 2$이므로 $\dim_{\mathrm H} K < s$이다.

**2.** $\dim_{\mathrm H} K < s$이므로 [[self-similar-sets-with-overlaps]]의 (4)에 의해 $\mathscr{H}^s(K) = 0$이고, 세 사상은 어떤 $V$로도 열린집합 조건을 만족하지 않는다.

**3.** $f_u = f_2 = f_1 \circ f_1 = f_v$이고 두 낱말의 길이의 합은 $m = 3$이다. $vu = 112$이고 그 닮음비는 $\frac13 \cdot \frac13 \cdot \frac19$이다. 실수 $t$에 대하여 $y = 3^{-t}$이라 하면, 길이 $3$인 낱말 전체에 걸친 $r_w^t$의 합은 $(2y + y^2)^3$이고, 여기에서 $vu$의 것 $y^4$을 뺀
$$
F(t) = (2y + y^2)^3 - y^4
$$
이 $1$이 되는 $t$가 $s'$이다. $t = \frac{\ln 2}{\ln 3}$이면 $y = \frac12$이고
$$
F(t) = \left(\tfrac54\right)^3 - \tfrac1{16} = \tfrac{121}{64} > 1
$$
이다. [[similarity-exponent]]의 (1)의 (ii)에 의해 $t > s'$이면 이 합은 $1$보다 작으므로 $\frac{\ln 2}{\ln 3} \le s'$이고, 합이 $1$이 아니므로 $\frac{\ln 2}{\ln 3} < s'$이다. 겹침 하나를 한 번 덜어 내는 것으로는 차원에 이르지 못한다.
:::

:::exercise[닮음사상이 아닌 두 사상]
$X = [0, 1]$에서 $f_1(x) = \dfrac{x}{4} + \dfrac{x^2}{16}$, $f_2(x) = 1 - f_1(x)$라 하고 끌개를 $K$라 하자.

1. $f_1$, $f_2$가 거리를 위아래로 누르는 축소사상계의 가정을 만족함을 보이고, 그 정리의 (1)로 $\dim_{\mathrm H} K$의 범위와 $\mathscr{H}^{1/2}(K)$의 양수인 하한을 구하라.
2. 길이 $2$인 낱말을 써서 $\dfrac12 < \dim_{\mathrm H} K < 0.68$임을 보여라.
:::

:::solution
**1.** $x, y \in X$이면
$$
\begin{aligned}
&|f_1(x) - f_1(y)| \\
&\quad = |x - y|\left(\frac14 + \frac{x + y}{16}\right)
\end{aligned}
$$
이고 $0 \le x + y \le 2$이므로 괄호 안의 수는 $\frac14$ 이상 $\frac38$ 이하이다. $|f_2(x) - f_2(y)| = |f_1(x) - f_1(y)|$이므로 $a_1 = a_2 = \frac14$, $b_1 = b_2 = \frac38$로 둘 수 있다. $f_1$은 증가하고 $f_1(0) = 0$, $f_1(1) = \frac5{16}$이므로 $f_1(X) = \left[0, \frac5{16}\right]$, $f_2(X) = \left[\frac{11}{16}, 1\right]$이다. 두 사상은 $X$를 $X$ 안으로 보내고, 조각은 $\frac{11}{16} - \frac{5}{16} = \frac38$ 이상 떨어져 있어 강한 분리 조건이 성립한다. $X$는 완비이다. 따라서 [[bi-lipschitz-iterated-function-systems]]의 가정이 $\eta = \frac38$로 성립한다.

[[similarity-exponent]]의 (1)의 (iii)에 의해 $\alpha = \frac{\ln 2}{\ln 4} = \frac12$, $\beta = \frac{\ln 2}{\ln(8/3)} = 0.706\cdots$이므로
$$
\begin{gathered}
\tfrac12 \le \dim_{\mathrm H} K \le \tfrac{\ln 2}{\ln(8/3)}, \\
\mathscr{H}^{1/2}(K) \ge \sqrt{\tfrac38} = 0.612\cdots
\end{gathered}
$$
이다.

**2.** $j \in \{1, 2\}$이고 $x' = f_j(x)$, $y' = f_j(y)$라 하면
$$
\begin{aligned}
&|f_{1j}(x) - f_{1j}(y)| = |x - y| \\
&\quad \cdot \left(\frac14 + \frac{x + y}{16}\right)\left(\frac14 + \frac{x' + y'}{16}\right)
\end{aligned}
$$
이다. $f_{2j} = 1 - f_{1j}$이므로 $f_{2j}$에서도 같은 식이다.

*$j = 1$.* $0 \le x' + y' \le \frac58$이므로 둘째 괄호는 $\frac14$ 이상 $\frac14 + \frac5{128} = \frac{37}{128}$ 이하이다. 그래서 $A_{11} = A_{21} = \frac1{16}$, $B_{11} = B_{21} = \frac38 \cdot \frac{37}{128} = \frac{111}{1024}$로 둘 수 있다.

*$j = 2$.* $\frac{11}8 \le x' + y' \le 2$이므로 둘째 괄호는 $\frac14 + \frac{11}{128} = \frac{43}{128}$ 이상 $\frac38$ 이하이다. 그래서 $A_{12} = A_{22} = \frac14 \cdot \frac{43}{128} = \frac{43}{512}$, $B_{12} = B_{22} = \frac9{64}$로 둘 수 있다.

*아래에서.* $\frac{43}{512} > \frac1{16}$이므로
$$
2\left(\tfrac1{16}\right)^{1/2} + 2\left(\tfrac{43}{512}\right)^{1/2} > 4 \cdot \tfrac14 = 1
$$
이다. 축소비의 지수와 상자 차원의 위 어림의 (1)의 (i), (ii)에 의해 $A_u$들의 지수는 $\frac12$보다 크다. 거리를 위아래로 누르는 축소사상계의 (4)에 의해 $\dim_{\mathrm H} K > \frac12$이다.

*위에서.* $\left(\frac{111}{1024}\right)^{0.68} = 0.2207\cdots$, $\left(\frac9{64}\right)^{0.68} = 0.2634\cdots$이므로
$$
2\left(\tfrac{111}{1024}\right)^{0.68} + 2\left(\tfrac9{64}\right)^{0.68} < 0.97 < 1
$$
이다. 같은 까닭으로 $B_u$들의 지수는 $0.68$보다 작고 $\dim_{\mathrm H} K < 0.68$이다.
:::

:::exercise[차원은 1이고 1차원 측도는 0인 콤팩트 집합]
자연수 $j$에 대하여 $s_j = \dfrac{j}{j + 1}$이라 하고, 차원을 정해 놓고 만드는 콤팩트 집합의 $C_s$로
$$
\begin{gathered}
K_j = \{2^{-j}(1 + x) : x \in C_{s_j}\}, \\
K = \{0\} \cup \bigcup_{j=1}^{\infty} K_j
\end{gathered}
$$
라 하자.

1. $K$는 $\mathbb{R}$의 콤팩트 부분집합임을 보여라.
2. $\dim_{\mathrm H} K = 1$이고 $\mathscr{H}^1(K) = 0$임을 보여라.
3. $K$는 닮음비가 $1$보다 작고 열린집합 조건을 만족하는 $\mathbb{R}$의 닮음사상들의 끌개가 아님을 보여라.
:::

:::solution
**1.** [[compact-sets-of-prescribed-dimension]]의 (1)의 (i)에 의해 $C_{s_j}$는 $[0, 1]$에 포함되는 콤팩트 집합이므로, $K_j$는 $[2^{-j}, 2^{1-j}]$에 포함되는 콤팩트 집합이고 $K \subseteq [0, 1]$은 유계이다. $K$가 닫힌집합임을 보이면 된다([[heine-borel-in-rn]]의 (3)을 $\mathbb{R}^1$에 쓴다).

$p \notin K$라 하자. $p < 0$이면 $(-\infty, 0)$이 $K$와 서로소인 $p$의 근방이다. $p > 0$이면 $2^{1-l} < \frac{p}{2}$인 자연수 $l$이 있고, $j \ge l$이면 $K_j \subseteq \left[0, \frac{p}{2}\right]$이다. $\left(\frac{p}{2}, \infty\right)$에서 유한 개의 닫힌집합 $K_1, \dots, K_{l-1}$을 뺀 것은 $K$와 서로소이고 $p$를 품는 열린집합이다. 따라서 $K$의 여집합은 열린집합이다.

**2.** 같은 항목의 (1)의 (ii)에 의해 $\dim_{\mathrm H} C_{s_j} = s_j$이고, $K_j$는 $C_{s_j}$를 닮음비 $2^{-j}$으로 옮긴 것이므로 [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (4)에 의해 $\dim_{\mathrm H} K_j = s_j$이다. 첫째 항이 $\{0\}$이고 $j + 1$째 항이 $K_j$인 콤팩트 집합열에 [[hausdorff-dimension]]의 (4)의 (ii)를 쓰면
$$
\dim_{\mathrm H} K = \sup\left\{0, \tfrac12, \tfrac23, \tfrac34, \dots\right\} = 1
$$
이다. 한편 $s_j < 1$이므로 하우스도르프 차원의 (1)에 의해 $\mathscr{H}^1(K_j) = 0$이고, $\mathscr{H}^1(\{0\}) = 0$이다. [[hausdorff-measure-of-compact-sets|콤팩트 집합: 유한 덮개와 가산 합집합]]의 (3)의 (i)과 (ii)에 의해 $\mathscr{H}^1(K) = 0$이다.

**3.** $K$가 그런 닮음사상들의 끌개이고 지수가 $s$라 하자. [[moran-hutchinson-theorem]]의 (2)에 의해 $s = \dim_{\mathrm H} K = 1$이고 $0 < \mathscr{H}^s(K) = \mathscr{H}^1(K)$이다. 이것은 2에 어긋난다.
:::
