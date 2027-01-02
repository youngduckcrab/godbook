---
written_by: Claude
status: reviewed
added: 2027-01-02
---

:::exercise[구간과 그 여집합]
$\mathbb{R}$ 위에서 $x$에 $\mathbf{1}[a \le x \le b]$를 대응시키는 함수를 모든 $a, b \in \mathbb{R}$에 걸쳐 모은 가설류를 $\mathcal{J}$라 하고, $\mathcal{H} = \mathcal{J} \cup \{1 - h : h \in \mathcal{J}\}$라 하자.

1. 모든 자연수 $n$에서 $\operatorname{growth}_{\mathcal{H}}(n) = n^2 - n + 2$임을 보여라. $n = 0$이면 어떤가?
2. $\operatorname{VCdim} \mathcal{H}$를 구하라.
3. $n = 4$에서 1의 값을 [[sauer-shelah-lemma|사우어–셸라흐 보조정리]]의 (1)이 주는 한계와 견주어라.
:::

:::solution
**1.** $\mathbb{R}$는 무한집합이므로 [[shattering-and-growth-function|부서지는 집합과 성장함수]]의 (1)에 의해 서로 다른 점 $x_1 < \dots < x_n$ 위의 무늬만 세면 된다. $\mathcal{J}$의 무늬는 모든 값이 $0$이거나, 값이 $1$인 자리가 이웃한 한 덩어리를 이루는 열이다. 그런 열은 모두 나타나고 그 개수는 [[vc-dimension-examples|VC 차원의 예]]의 (2)에 의해 $1 + n + C(n, 2)$이다. 여집합의 무늬는 이 열들의 $0$과 $1$을 맞바꾼 것이므로 개수가 같다.

두 쪽에 모두 드는 열을 센다. 값이 모두 $0$인 열과 모두 $1$인 열은 양쪽에 든다. 그 밖의 열이 양쪽에 들려면 $1$인 자리도 $0$인 자리도 한 덩어리여야 한다. 곧 $0$ 몇 개 뒤에 $1$이 이어지거나 $1$ 몇 개 뒤에 $0$이 이어지는 열이고, 바뀌는 곳이 $n - 1$군데 가운데 하나이므로 모두 $2(n - 1)$개이다. 따라서 양쪽에 드는 열은 $2 + 2(n - 1) = 2n$개이고
$$
\begin{aligned}
&\operatorname{growth}_{\mathcal{H}}(n) \\
&\quad = 2\Bigl(1 + n + \frac{n(n - 1)}{2}\Bigr) - 2n \\
&\quad = n^2 - n + 2
\end{aligned}
$$
이다. $n = 0$이면 같은 항목의 (2)에 의해 값은 $1$이고 이 식의 값 $2$와 다르다. 이때는 값이 모두 $0$인 열과 모두 $1$인 열이 같은 빈 열이기 때문이다.

**2.** $\operatorname{growth}_{\mathcal{H}}(3) = 8 = 2^3$이고 $\operatorname{growth}_{\mathcal{H}}(4) = 14 < 2^4$이다. [[vc-dimension|VC 차원]]의 (1)의 (i)에 의해 VC 차원은 $3$ 이상이고 $4$ 이상은 아니므로 $3$이다. 점 네 개에서 빠지는 두 무늬는 $(0, 1, 0, 1)$과 $(1, 0, 1, 0)$이다.

**3.** $d = 3$, $n = 4$이면 한계는 $1 + 4 + 6 + 4 = 15$이고 참값은 $14$이다. 이 가설류에서는 한계에 이르지 않는다.
:::

:::exercise[입력을 바꾸어 넣기]
$X$, $X'$이 공집합이 아닌 집합, $\varphi : X' \to X$가 함수이고 $\mathcal{H}$가 $X$ 위의 공집합이 아닌 이진 가설류라 하자. $\mathcal{H}_\varphi = \{h \circ \varphi : h \in \mathcal{H}\}$는 $X'$ 위의 이진 가설류이다.

1. $\operatorname{VCdim} \mathcal{H}_\varphi \le \operatorname{VCdim} \mathcal{H}$임을 보여라.
2. $\varphi$가 $X$로의 전사이면 등호가 성립함을 보여라.
3. 1에서 등호가 성립하지 않는 예를 하나 들어라.
:::

:::solution
**1.** $\mathcal{H}_\varphi$가 원소를 $n$개 갖는 $C' \subseteq X'$을 부순다고 하자. 서로 다른 $a, b \in C'$을 잡으면 $a$에서 $0$, $b$에서 $1$인 함수 $C' \to \{0, 1\}$이 있으므로 $h(\varphi(a)) = 0$, $h(\varphi(b)) = 1$인 $h \in \mathcal{H}$가 있다. 따라서 $\varphi(a) \ne \varphi(b)$이다. 곧 $\varphi$는 $C'$에서 단사이고 $C = \varphi(C')$은 원소를 $n$개 갖는다.

함수 $y : C \to \{0, 1\}$을 아무것이나 잡자. $C'$의 점 $a$에서의 값이 $y(\varphi(a))$인 함수를 $h \circ \varphi$가 맞추는 $h \in \mathcal{H}$가 있고, 이 $h$는 $C$에서 $y$와 같다. 그러므로 $\mathcal{H}$는 $C$를 부순다. [[vc-dimension|VC 차원]]의 (1)의 (i)에 의해, $0$ 이상인 모든 정수 $n$에서 $\operatorname{VCdim} \mathcal{H}_\varphi \ge n$이면 $\operatorname{VCdim} \mathcal{H} \ge n$이다. VC 차원이 $\infty$인 경우를 넣어도 이것은 주장의 부등식과 같은 말이다.

**2.** $\mathcal{H}$가 원소를 $n$개 갖는 $C = \{x_1, \dots, x_n\}$을 부순다고 하자. $\varphi$가 전사이므로 $i$마다 $\varphi(a_i) = x_i$인 $a_i \in X'$이 있다. 점이 유한 개이므로 이런 $a_1, \dots, a_n$을 차례로 잡을 수 있고, $x_i$가 서로 다르므로 $a_i$도 서로 다르다. $y_1, \dots, y_n \in \{0, 1\}$이면 모든 $i$에서 $h(x_i) = y_i$인 $h \in \mathcal{H}$가 있고 $(h \circ \varphi)(a_i) = y_i$이다. 따라서 $\mathcal{H}_\varphi$는 $\{a_1, \dots, a_n\}$을 부순다. 1과 같은 까닭으로 $\operatorname{VCdim} \mathcal{H} \le \operatorname{VCdim} \mathcal{H}_\varphi$이고, 1과 합치면 등호이다.

**3.** $X = X' = \{1, 2\}$, $\mathcal{H} = \{0, 1\}^X$이고 $\varphi$의 값이 늘 $1$이라 하자. $\operatorname{VCdim} \mathcal{H} = 2$이다. $\mathcal{H}_\varphi$는 두 상수함수의 집합이고, 점 하나는 부수지만 $\{1, 2\}$에서는 무늬 $(0, 1)$이 없으므로 VC 차원은 $1$이다.
:::

:::exercise[두 종류의 입력]
$X_1$과 $X_2$가 공집합이 아니고 $X_1 \cap X_2 = \emptyset$이며, $\mathcal{H}_1$과 $\mathcal{H}_2$가 각각 $X_1$과 $X_2$ 위의 공집합이 아닌 이진 가설류라 하자. $h|_{X_1} \in \mathcal{H}_1$이고 $h|_{X_2} \in \mathcal{H}_2$인 함수 $h : X_1 \cup X_2 \to \{0, 1\}$ 전체의 집합을 $\mathcal{H}$라 하자.

1. $C$가 $X_1 \cup X_2$의 유한 부분집합이고 $C_j = C \cap X_j$이면, $\mathcal{H}$가 $C$를 부수는 것은 정확히 $\mathcal{H}_1$이 $C_1$을 부수고 $\mathcal{H}_2$가 $C_2$를 부술 때임을 보여라.
2. $\operatorname{VCdim} \mathcal{H}_1 = d_1$과 $\operatorname{VCdim} \mathcal{H}_2 = d_2$가 모두 유한하면 $\operatorname{VCdim} \mathcal{H} = d_1 + d_2$임을 보여라. 하나가 $\infty$이면 어떤가?
:::

:::solution
**1.** *$\mathcal{H}$가 $C$를 부수면.* [[shattering-and-growth-function|부서지는 집합과 성장함수]]의 (4)의 (i)에 의해 $\mathcal{H}$는 $C_1$도 부순다. $y_1 : C_1 \to \{0, 1\}$에 대하여 $C_1$에서 $y_1$과 같은 $h \in \mathcal{H}$가 있고, $h|_{X_1} \in \mathcal{H}_1$도 $C_1$에서 $y_1$과 같다. 따라서 $\mathcal{H}_1$은 $C_1$을 부순다. 첨자 $1$을 $2$로 바꾸면 $\mathcal{H}_2$가 $C_2$를 부순다는 것을 얻는다.

*거꾸로.* $y : C \to \{0, 1\}$을 잡자. $C_1$에서 $y$와 같은 $h_1 \in \mathcal{H}_1$과 $C_2$에서 $y$와 같은 $h_2 \in \mathcal{H}_2$가 있다. $X_1$과 $X_2$가 만나지 않으므로 $X_1$에서 $h_1$, $X_2$에서 $h_2$와 같은 함수 $h$가 정해지고 $h \in \mathcal{H}$이다. $C = C_1 \cup C_2$이므로 $h$는 $C$에서 $y$와 같다.

**2.** $\mathcal{H}_1$과 $\mathcal{H}_2$에서 가설을 하나씩 잡아 1에서처럼 이으면 $\mathcal{H}$의 원소이므로 $\mathcal{H} \ne \emptyset$이다. $\mathcal{H}$가 $C$를 부수면 1과 [[vc-dimension|VC 차원]]의 정의에 의해 $|C_1| \le d_1$, $|C_2| \le d_2$이고 $|C| = |C_1| + |C_2| \le d_1 + d_2$이다. 거꾸로 $\mathcal{H}_j$가 부수는, 원소가 $d_j$개인 $C_j \subseteq X_j$를 잡으면 1에 의해 $\mathcal{H}$는 원소가 $d_1 + d_2$개인 $C_1 \cup C_2$를 부순다. 따라서 $\operatorname{VCdim} \mathcal{H} = d_1 + d_2$이다.

$\operatorname{VCdim} \mathcal{H}_1 = \infty$이면 모든 $n$에서 $\mathcal{H}_1$이 원소가 $n$개인 집합 $C_1$을 부순다. $C_2 = \emptyset$은 $\mathcal{H}_2 \ne \emptyset$이 부수므로 1에 의해 $\mathcal{H}$가 $C_1$을 부순다. 따라서 $\operatorname{VCdim} \mathcal{H} = \infty$이다. $\operatorname{VCdim} \mathcal{H}_2 = \infty$일 때도 두 첨자를 맞바꾸면 같다.
:::

:::exercise[포물선의 위쪽]
평면 $\mathbb{R}^2$ 위에서, 실수 $a$, $b$, $c$마다 $x_2 \ge ax_1^2 + bx_1 + c$이면 값이 $1$, 그 밖에서 값이 $0$인 함수를 모두 모은 가설류를 $\mathcal{H}$라 하자.

1. $\operatorname{VCdim} \mathcal{H} = 3$임을 보여라.
2. $\{(0, 0), (1, 0), (2, 0)\}$은 부서지고 $\{(0, 0), (0, 1)\}$은 부서지지 않음을 보여라.
:::

:::solution
**1.** $\mathbb{R}^2$ 위의 함수 가운데 $x$에서의 값이 $c_0 + c_1x_1 + c_2x_1^2$($c_0$, $c_1$, $c_2$는 실수)인 것 전체의 집합을 $E$라 하자. $E$는 값이 $1$, $x_1$, $x_1^2$인 세 함수가 생성하는 부분공간이다. 이 세 함수는 일차독립이다. $c_0 + c_1x_1 + c_2x_1^2$이 모든 점에서 $0$이면 $x_1 = 0$에서 $c_0 = 0$이고, $x_1 = 1$과 $x_1 = -1$에서 $c_1 + c_2 = 0$, $-c_1 + c_2 = 0$이므로 $c_1 = c_2 = 0$이기 때문이다. 따라서 $\dim E = 3$이다.

$g(x) = x_2$로 두자. $x_2 \ge ax_1^2 + bx_1 + c$는 $x$에서의 값이 $-c - bx_1 - ax_1^2$인 $f \in E$에 대하여 $f(x) + g(x) \ge 0$이라는 말이고, $(a, b, c)$가 모든 실수의 세 짝을 지나면 $f$는 $E$의 모든 원소를 지난다. 곧 $\mathcal{H} = \{\operatorname{pos}(f + g) : f \in E\}$이다. [[vc-dimension-of-function-spaces|함수공간이 정하는 분류기의 VC 차원]]의 (2)에 의해 VC 차원은 $3$이다.

**2.** 라벨 $y_0, y_1, y_2 \in \{0, 1\}$을 아무렇게나 잡자. $y_j = 1$이면 $t_j = -1$, $y_j = 0$이면 $t_j = 1$로 둔다. 이차 이하의 식 $q(u) = au^2 + bu + c$에서 $q(0) = t_0$, $q(1) = t_1$, $q(2) = t_2$가 되려면
$$
\begin{aligned}
c &= t_0, \\
a &= \tfrac12(t_0 - 2t_1 + t_2), \\
b &= t_1 - t_0 - a
\end{aligned}
$$
로 두면 된다. 실제로 $q(1) = a + b + c = t_1$이고 $q(2) = 4a + 2b + c = 2a + 2t_1 - t_0 = t_2$이다. 점 $(j, 0)$에서 $0 \ge q(j)$인 것은 정확히 $t_j = -1$, 곧 $y_j = 1$일 때이므로 이 함수가 라벨을 맞춘다.

$(0, 0)$과 $(0, 1)$에서는 조건이 각각 $0 \ge c$와 $1 \ge c$이다. 앞의 것이 성립하면 뒤의 것도 성립하므로 $(0, 0)$에서 $1$, $(0, 1)$에서 $0$인 무늬가 없다.
:::

:::exercise[좌표 하나에 문턱값 두기]
$d$가 자연수라 하자. $j \in \{1, \dots, d\}$와 실수 $a$마다 $\mathbb{R}^d$ 위에서 $x$에 $\mathbf{1}[x_j \ge a]$를 대응시키는 함수를 생각하고, 이런 함수 전체의 집합을 $\mathcal{H}_d$라 하자.

1. 모든 자연수 $n$에서 $\operatorname{growth}_{\mathcal{H}_d}(n) \le d(n - 1) + 2$임을 보여라.
2. $k$가 자연수이고 $d = 2^k$이면 $k \le \operatorname{VCdim} \mathcal{H}_d \le 2k$임을 보여라.
3. $d = 1024$일 때 이 가설류의 VC 차원을 $\mathbb{R}^d$의 반공간 전체의 VC 차원과 견주어라.
:::

:::solution
**1.** $\mathbb{R}^d$의 점 $p_1, \dots, p_n$을 잡고 $j$를 정하자. $\mathbf{1}[x_j \ge a]$의 무늬에서 값이 $1$인 자리는 $j$번째 좌표가 $a$ 이상인 점의 번호이다. $n$개의 $j$번째 좌표에 나오는 서로 다른 수를 $r$개($1 \le r \le n$)라 하면 이런 무늬는 꼭 $r + 1$개이고, 그 가운데에는 모두 $1$인 것과 모두 $0$인 것이 있다. 그러므로 나머지는 $r - 1 \le n - 1$개 이하이다. $j$를 $1$부터 $d$까지 바꾸면 상수가 아닌 무늬는 모두 $d(n - 1)$개 이하이고, 상수인 무늬는 둘이다. 더하면 $d(n - 1) + 2$개 이하이다.

**2.** *아래쪽.* $\{0, 1\}^k$의 원소는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $2^k = d$개이므로 $y^{(1)}, \dots, y^{(d)}$로 늘어놓을 수 있다. $1 \le i \le k$마다 $j$번째 좌표가 $y^{(j)}$의 $i$번째 성분인 점 $p_i \in \mathbb{R}^d$를 둔다. $\mathbf{1}[x_j \ge \tfrac12]$이 $p_1, \dots, p_k$ 위에 남기는 무늬는 $y^{(j)}$이므로 모든 무늬가 나타난다. $i \ne i'$이면 두 자리의 성분이 다른 $y^{(j)}$가 있으므로 $p_i \ne p_{i'}$이다. 따라서 $\mathcal{H}_d$는 원소가 $k$개인 집합을 부순다.

*위쪽.* $\operatorname{VCdim} \mathcal{H}_d \ge 2k + 1$이라고 가정하자. [[vc-dimension|VC 차원]]의 (1)의 (i)과 이 문제의 1에 의해
$$
\begin{aligned}
2^{2k+1} &= \operatorname{growth}_{\mathcal{H}_d}(2k + 1) \\
&\le 2^k \cdot 2k + 2
\end{aligned}
$$
이다. 그런데 [[bernoulli-inequality|베르누이 부등식]]에서 $2^k \ge 1 + k$이므로
$$
\begin{aligned}
2^{2k+1} &= 2^k \cdot 2 \cdot 2^k \\
&\ge 2^k(2k + 2) \\
&= 2^k \cdot 2k + 2^{k+1} \\
&\ge 2^k \cdot 2k + 4
\end{aligned}
$$
이어서 모순이다. 따라서 $\operatorname{VCdim} \mathcal{H}_d \le 2k$이다.

**3.** $1024 = 2^{10}$이므로 $\mathcal{H}_d$의 VC 차원은 $10$ 이상 $20$ 이하이다. 반공간 전체의 VC 차원은 [[vc-dimension-of-half-spaces|반공간의 VC 차원]]의 (1)에 의해 $1025$이다. 어느 좌표를 볼지 고르는 자유는 VC 차원을 좌표의 개수만큼이 아니라 그 로그만큼만 키운다.
:::

:::exercise[절반보다 많은 부분집합]
$m$이 $0$ 이상인 정수이고 $A$가 원소를 $2m + 1$개 갖는 집합, $\mathcal{F} \subseteq \mathscr{P}(A)$라 하자.

1. $\displaystyle\sum_{i=0}^{m} C(2m + 1, i) = 2^{2m}$임을 보여라.
2. $|\mathcal{F}| > 2^{2m}$이면, 곧 $\mathcal{F}$가 $A$의 부분집합 가운데 절반보다 많은 것을 가지면, $\mathcal{F}$가 원소를 $m + 1$개 갖는 집합을 부숨을 보여라.
3. 2에서 "절반보다 많은"을 "절반 이상인"으로 바꿀 수 없음을 보여라.
:::

:::solution
**1.** [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (3)에 의해 $i = 0, \dots, 2m + 1$에서의 $C(2m + 1, i)$의 합은 $2^{2m+1}$이다. [[binomial-coefficient|이항계수]]의 (3)에 의해 $C(2m + 1, i) = C(2m + 1, 2m + 1 - i)$이고, $i$가 $0$부터 $m$까지 바뀌면 $2m + 1 - i$는 $m + 1$부터 $2m + 1$까지의 수를 꼭 한 번씩 지난다. 따라서 앞쪽 절반의 합과 뒤쪽 절반의 합이 같고, 앞쪽의 합은 $2^{2m}$이다.

**2.** [[pajor-inequality|파조르 부등식]]의 (1)에 의해 $\mathcal{F}$가 부수는 집합은 $2^{2m}$개보다 많다. 원소가 $m$개 이하인 $A$의 부분집합은 1에 의해 꼭 $2^{2m}$개이므로, 부서지는 집합 가운데 원소가 $m + 1$개 이상인 것이 있다. 그 집합의 원소 $m + 1$개로 된 부분집합은 [[shattering-and-growth-function|부서지는 집합과 성장함수]]의 (4)의 (i)에 의해 역시 부서진다.

**3.** 원소가 $m$개 이하인 부분집합 전체의 집합을 $\mathcal{F}$라 하자. 1에 의해 $|\mathcal{F}| = 2^{2m}$이고 이것은 $|\mathscr{P}(A)| = 2^{2m+1}$의 꼭 절반이다. $\mathcal{F}$의 원소의 부분집합은 다시 $\mathcal{F}$의 원소이므로 파조르 부등식의 (2)에 의해 $\mathcal{F}$가 부수는 집합은 $\mathcal{F}$의 원소들이고, 모두 원소가 $m$개 이하이다.
:::

:::exercise[차이에 닫힌 가설류]
$X$가 공집합이 아닌 집합이고 $\mathcal{H}$가 $X$ 위의 공집합이 아닌 유한한 이진 가설류라 하자. 모든 $g, h \in \mathcal{H}$에 대하여 $x$에서의 값이 $|g(x) - h(x)|$인 함수 $|g - h|$가 $\mathcal{H}$에 든다고 하자.

1. $|\mathcal{H}| = 2^{\operatorname{VCdim} \mathcal{H}}$임을 보여라.
2. $X = \{1, 2, 3, 4\}$이고 $\mathcal{H}$가 값이 $1$인 점이 짝수 개($0$개도 짝수 개이다)인 함수 전체의 집합일 때, 1로 VC 차원을 구하라.
3. 닫혀 있다는 가정을 빼면 1이 성립하지 않는 예를 들어라.
:::

:::solution
**1.** [[vc-dimension|VC 차원]]의 (2)에 의해 VC 차원은 유한하다. 그 값을 $d$라 하고, $\mathcal{H}$가 부수는, 원소가 $d$개인 $C \subseteq X$를 잡자. $h \in \mathcal{H}$를 $h|_C$로 보내는 함수 $\mathcal{H} \to \{0, 1\}^C$는 $C$가 부서지므로 전사이다. 이 함수가 단사임을 보이면 $|\mathcal{H}| = |\{0, 1\}^C| = 2^d$이다.

단사가 아니라고 가정하자. $C$에서 같은 서로 다른 $h, h' \in \mathcal{H}$가 있다. $u = |h - h'|$은 $\mathcal{H}$의 원소이고, $C$의 모든 점에서 $0$이며, $u(x_0) = 1$인 $x_0 \in X$가 있다. $x_0 \notin C$이다. $\mathcal{H}$가 $C \cup \{x_0\}$을 부순다는 것을 보이자. $y : C \cup \{x_0\} \to \{0, 1\}$을 잡으면 $C$에서 $y$와 같은 $g \in \mathcal{H}$가 있다. $g(x_0) = y(x_0)$이면 $g$가 $y$를 맞춘다. $g(x_0) \ne y(x_0)$이면 $g' = |g - u| \in \mathcal{H}$를 쓴다. $C$에서는 $u = 0$이므로 $g' = g = y$이고, $x_0$에서는
$$
\begin{aligned}
g'(x_0) &= |g(x_0) - 1| \\
&= 1 - g(x_0) = y(x_0)
\end{aligned}
$$
이다. 따라서 $\mathcal{H}$는 원소가 $d + 1$개인 집합을 부수고, 이것은 VC 차원이 $d$라는 것에 어긋난다.

**2.** 점 $x$에서 $|g(x) - h(x)| = 1$인 것은 $g(x)$와 $h(x)$ 가운데 꼭 하나가 $1$일 때이다. $g$, $h$가 $1$인 점이 각각 $p$개, $q$개이고 둘 다 $1$인 점이 $r$개이면 $|g - h|$가 $1$인 점은 $p + q - 2r$개이다. $p$와 $q$가 짝수이면 이 수도 짝수이므로 $\mathcal{H}$는 가정을 만족한다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (2)에 의해 $|\mathcal{H}| = C(4, 0) + C(4, 2) + C(4, 4) = 8 = 2^3$이므로 VC 차원은 $3$이다.

**3.** $X = \{1, 2\}$이고 $\mathcal{H}$가 값이 모두 $1$인 함수를 뺀 나머지 세 함수의 집합이라 하자. $1$에서만 $1$인 함수와 $2$에서만 $1$인 함수의 차이는 값이 모두 $1$인 함수이므로 $\mathcal{H}$는 닫혀 있지 않다. $|\mathcal{H}| = 3$은 $2$의 거듭제곱이 아니므로 1의 등식이 성립할 수 없다.
:::
