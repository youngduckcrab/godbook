---
title: 보어 집합 속의 일반화 등차수열
title_en: Generalized Arithmetic Progressions in Bohr Sets
aliases: [보어 집합 속의 등차수열, 보어 집합의 구조, progression in a Bohr set, structure of Bohr sets, geometry of numbers for Bohr sets]
kind: theorem
field: combinatorics
msc: ["11B30", "11H06", "11B25"]
level: undergrad
summary: 소수 N 을 법으로 하는 정수에서 진동수가 k 개이고 반지름이 2분의 1 보다 작은 보어 집합은 차원이 k 이고 겹침 없는 일반화 등차수열을 포함한다. 그 원소의 개수는 N 의 상수배보다 크고, 상수는 k 와 반지름만으로 정해진다. 격자의 짧은 일차독립 벡터로 증명한다.
requires: [set, subset, set-operations, function, finite-set, image-of-finite-set, absolute-value, floor-function, square-root-exists, power-of-a-real-number, finite-product-of-reals, prime-number, euclids-lemma, divisibility, integers-modulo-n, group, subgroup, left-coset, lagrange-theorem, linear-independence, norm-in-inner-product-space, triangle-inequality-for-norm, euclidean-metric-on-rn, lattice-in-rn, short-independent-lattice-vectors, generalized-arithmetic-progression, bohr-set]
proof: full
sources:
  - ref: green-ruzsa-freiman-theorem
    loc: "4. The structure of Bohr sets, Proposition 4.2 와 그 증명, pp. 9–10"
    checked: original
    note: "출처는 아무 유한 아벨군에서 진동수가 d 개인 보어 집합이 크기가 (ρ/d)^d·|G| 이상인 coset progression 을 포함한다는 것을 민코프스키의 둘째 정리로 증명한다. 이 항목은 소수를 법으로 하는 정수로 좁혀 부분군의 몫이 나오지 않게 하고, 둘째 정리 대신 약한 꼴인 짧은 일차독립 격자벡터를 써서 상수가 (ρ/(k√k))^k 이다. 노름도 출처의 볼록집합 대신 유클리드 노름을 쓴다. 격자벡터의 계수의 한계를 ρ/(kλ_i) 의 바닥으로 잡는 것은 출처와 같다."
  - ref: zhang-roth-type-theorems
    loc: "4.1.3. Density Increment Strategy, Lemma 4.2 와 Lemma 4.3, p. 8"
    checked: original
    note: "소수를 법으로 하는 정수에서 진동수가 d 개인 보어 집합이 길이가 그 크기의 d 제곱근의 상수배 이상인 등차수열을 포함한다고 증명 없이 적는다. 이 항목은 등차수열 하나 대신 차원이 k 인 등차수열을 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$이 [[prime-number|소수]]이고 $k$가 자연수이며 $\rho$가 $0 < \rho < \frac{1}{2}$인 실수라 하자. $\operatorname{Bohr}(\Gamma, \rho) \subseteq \mathbb{Z}_N$은 [[bohr-set|보어 집합]]의 것이고, 일반화 등차수열과 그 차원, 겹침 없다는 말은 [[generalized-arithmetic-progression|일반화 등차수열]]의 것이다.

1. ($N$의 배수가 아닌 진동수) $\gamma_1, \dots, \gamma_k$가 어느 것도 $N$의 배수가 아닌 정수의 열이고 $\Gamma = \{\gamma_1, \dots, \gamma_k\}$라 하자. 그러면 정수의 열 $x_1, \dots, x_k$와 $0$ 이상인 정수의 열 $M_1, \dots, M_k$가 있어서
   $$
   \begin{aligned}
   P = \{&l_1 \cdot [x_1] + \cdots + l_k \cdot [x_k] : \\
   &l_1, \dots, l_k \in \mathbb{Z}, \\
   &\text{모든 } i \text{에서 } |l_i| \le M_i\}
   \end{aligned}
   $$
   는 길이가 $2M_1 + 1, \dots, 2M_k + 1$이고 차원이 $k$인 겹침 없는 일반화 등차수열이며, $P \subseteq \operatorname{Bohr}(\Gamma, \rho)$이고
   $$
   |P| > \Bigl(\frac{\rho}{k\sqrt{k}}\Bigr)^k N
   $$
   이다.
2. (일반적인 진동수) $\Gamma \subseteq \mathbb{Z}$가 $|\Gamma| \le k$인 유한집합이면(공집합이어도 되고 $N$의 배수를 품어도 된다), 차원이 $k$이고 겹침 없으며
   $$
   \begin{gathered}
   P \subseteq \operatorname{Bohr}(\Gamma, \rho), \\
   |P| > \Bigl(\frac{\rho}{k\sqrt{k}}\Bigr)^k N
   \end{gathered}
   $$
   인 $\mathbb{Z}_N$의 일반화 등차수열 $P$가 있다.
:::

:::english
Let $N$ be a prime number, $k$ a positive integer and $\rho$ a real number with $0 < \rho < \frac{1}{2}$. The set $\operatorname{Bohr}(\Gamma, \rho) \subseteq \mathbb{Z}_N$ is as in the entry on Bohr sets, and generalized arithmetic progressions, their dimension and properness are as in the entry on generalized arithmetic progressions.

1. (Frequencies that are not multiples of $N$) Let $\gamma_1, \dots, \gamma_k$ be a sequence of integers none of which is a multiple of $N$, and let $\Gamma = \{\gamma_1, \dots, \gamma_k\}$. Then there are a sequence of integers $x_1, \dots, x_k$ and a sequence of nonnegative integers $M_1, \dots, M_k$ such that
   $$
   \begin{aligned}
   P = \{&l_1 \cdot [x_1] + \cdots + l_k \cdot [x_k] : \\
   &l_1, \dots, l_k \in \mathbb{Z}, \\
   &|l_i| \le M_i \text{ for all } i\}
   \end{aligned}
   $$
   is a proper generalized arithmetic progression of dimension $k$ with lengths $2M_1 + 1, \dots, 2M_k + 1$, $P \subseteq \operatorname{Bohr}(\Gamma, \rho)$, and
   $$
   |P| > \Bigl(\frac{\rho}{k\sqrt{k}}\Bigr)^k N.
   $$
2. (General frequencies) If $\Gamma \subseteq \mathbb{Z}$ is a finite set with $|\Gamma| \le k$ (it may be empty and may contain multiples of $N$), then there is a proper generalized arithmetic progression $P$ of dimension $k$ in $\mathbb{Z}_N$ with
   $$
   \begin{gathered}
   P \subseteq \operatorname{Bohr}(\Gamma, \rho), \\
   |P| > \Bigl(\frac{\rho}{k\sqrt{k}}\Bigr)^k N.
   \end{gathered}
   $$
:::

## 직관

$x$를 하나 움직이면 바퀴 $k$개가 동시에 돕니다. 바퀴의 위치를 좌표로 적으면 $x$는 $\mathbb{R}^k$의 점 $x\bigl(\frac{\gamma_1}{N}, \dots, \frac{\gamma_k}{N}\bigr)$이 되고, 한 바퀴를 온전히 돈 것은 무시하므로 정수점만큼 옮긴 것을 같은 위치로 봅니다. 이 점들과 정수점을 모두 모으면 격자가 됩니다. 단위 상자마다 점이 $N$개씩 들어 있는 촘촘한 격자입니다.

보어 집합은 이 격자에서 원점 가까이 있는 점들입니다. 격자에는 짧은 벡터가 서로 다른 방향으로 $k$개 있습니다. 그 벡터들의 작은 정수배를 더한 점은 여전히 원점 가까이 있으므로, 거기서 읽은 $x$들이 보어 집합에 듭니다. 이것이 차원 $k$인 일반화 등차수열입니다.

반지름이 $\frac{1}{2}$보다 작다는 조건은 겹침을 막습니다. 서로 다른 두 조합이 같은 $x$를 준다면 그 차는 정수점이어야 하는데, 두 점이 모두 원점에서 $\frac{1}{2}$보다 가까우면 차의 길이는 $1$보다 작아서 $0$일 수밖에 없습니다.

## 증명

:::idea
$\mathbb{Z}^k$와 $\bigl(\frac{\gamma_1}{N}, \dots, \frac{\gamma_k}{N}\bigr)$이 생성하는 격자의 여부피가 $\frac{1}{N}$임을 보이고, 그 격자의 짧은 일차독립 벡터들의 작은 정수배를 모읍니다.
:::

:::hint
$g = \bigl(\frac{\gamma_1}{N}, \dots, \frac{\gamma_k}{N}\bigr)$라 할 때, $N$이 소수이므로 $xg \in \mathbb{Z}^k$인 것은 정확히 $N \mid x$일 때입니다.
:::

:::hint
짧은 벡터를 $v_i = m_i + x_i g$($m_i \in \mathbb{Z}^k$, $x_i \in \mathbb{Z}$)로 쓰고, $l_i$의 한계를 $\frac{\rho}{k \lVert v_i \rVert}$의 바닥으로 잡아 보세요.
:::

:::hint
(2)에서는 $N$의 배수를 $\Gamma$에서 빼고 (1)을 쓴 뒤, 길이 $1$을 덧붙여 차원을 $k$로 맞춥니다.
:::

:::proof
**(1)** (격자) $g = \bigl(\frac{\gamma_1}{N}, \dots, \frac{\gamma_k}{N}\bigr) \in \mathbb{R}^k$라 하고
$$
\mathfrak{L} = \{m + xg : m \in \mathbb{Z}^k,\ x \in \mathbb{Z}\}
$$
로 두자. $\mathfrak{L}$은 덧셈군 $\mathbb{R}^k$의 부분군이고 $\mathbb{Z}^k \subseteq \mathfrak{L} \subseteq \mathfrak{K}$이다. 여기서 $\mathfrak{K}$는 모든 성분이 $\frac{1}{N}$의 정수배인 점 전체의 집합이다. [[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 (1)의 (iii)에 의해 $\mathbb{Z}^k$와 $\mathfrak{K}$는 격자이고 $\operatorname{covol}(\mathbb{Z}^k) = 1$이다. 같은 항목의 (2)의 (i)에 의해 $\mathfrak{K}$에서 $\mathbb{Z}^k$의 지표는 유한하다. 잉여류 $c + \mathbb{Z}^k$를 $c + \mathfrak{L}$로 보내는 함수 $\mathfrak{K}/\mathbb{Z}^k \to \mathfrak{K}/\mathfrak{L}$은 $\mathbb{Z}^k \subseteq \mathfrak{L}$이므로 잘 정의되고 전사이다. [[image-of-finite-set|유한집합의 상]]의 4에 의해 $\mathfrak{K}/\mathfrak{L}$은 유한집합이고, 다시 (2)의 (i)에 의해 $\mathfrak{L}$은 격자이다.

(여부피) $\mathfrak{L}$에서 $\mathbb{Z}^k$의 잉여류는 모두 $xg + \mathbb{Z}^k$($x \in \mathbb{Z}$) 꼴이다. $xg + \mathbb{Z}^k = x'g + \mathbb{Z}^k$인 것은 정확히 모든 $j$에서 $N \mid (x - x')\gamma_j$일 때이다. $N$은 소수이고 $N \nmid \gamma_1$이므로 [[euclids-lemma|유클리드 보조정리]]의 1에 의해 이것은 정확히 $N \mid x - x'$일 때이다. 따라서 $\mathfrak{L}$에서 $\mathbb{Z}^k$의 잉여류는 $0 \le x \le N - 1$인 $x$에 대한 $N$개이고, $[\mathfrak{L} : \mathbb{Z}^k] = N$이다. (2)의 (i)에 의해 $1 = N \operatorname{covol}(\mathfrak{L})$, 곧 $\operatorname{covol}(\mathfrak{L}) = \frac{1}{N}$이다.

(등차수열) [[short-independent-lattice-vectors|짧은 일차독립 격자벡터]]에 의해 일차독립인 $v_1, \dots, v_k \in \mathfrak{L}$로서 $\lambda_i = \lVert v_i \rVert$에 대하여
$$
\lambda_1 \lambda_2 \cdots \lambda_k \le \frac{(\sqrt{k})^k}{N}
$$
인 것이 있다. $1 \le i \le k$인 $i$마다 $v_i = m_i + x_i g$인 $m_i \in \mathbb{Z}^k$와 $x_i \in \mathbb{Z}$를 잡고
$$
M_i = \Bigl\lfloor \frac{\rho}{k\lambda_i} \Bigr\rfloor
$$
로 둔다. $\lambda_i > 0$이므로 $M_i$는 $0$ 이상인 정수이다. 이 $x_i$와 $M_i$로 $P$를 정한다. 일반화 등차수열의 (6)에 의해 $P$는 차원이 $k$이고 길이가 $2M_i + 1$인 일반화 등차수열이다.

(보어 집합에 든다) $|l_i| \le M_i$라 하고 $w = \sum_{i=1}^{k} l_i v_i$, $x = \sum_{i=1}^{k} l_i x_i$, $m = \sum_{i=1}^{k} l_i m_i$라 하자. $w = m + xg$이고 $m \in \mathbb{Z}^k$이다. [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (5)와 [[norm-in-inner-product-space|내적공간의 노름]]의 (3)에 의해
$$
\begin{aligned}
\lVert w \rVert &\le \sum_{i=1}^{k} |l_i|\,\lambda_i \le \sum_{i=1}^{k} M_i \lambda_i \\
&\le \sum_{i=1}^{k} \frac{\rho}{k} = \rho
\end{aligned}
$$
이다. $w$의 $j$번째 성분은 $\frac{\gamma_j x}{N}$에 정수를 더한 것이고 그 절댓값은 $\lVert w \rVert \le \rho$ 이하이다([[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (i)). 보어 집합의 (1)에 의해 모든 $j$에서 $\delta_{\mathbb{Z}}\bigl(\frac{\gamma_j x}{N}\bigr) \le \rho$이다. 곧 $\sum_{i=1}^{k} l_i \cdot [x_i] = [x] \in \operatorname{Bohr}(\Gamma, \rho)$이다.

(겹침 없다) $|l_i| \le M_i$, $|l'_i| \le M_i$이고 $\sum l_i \cdot [x_i] = \sum l'_i \cdot [x_i]$라 하자. $w$, $x$, $m$을 위와 같이 정하고 $l'_i$로 만든 것을 $w'$, $x'$, $m'$이라 하면 $N \mid x - x'$이다. 따라서 $(x - x')g \in \mathbb{Z}^k$이고 $w - w' = (m - m') + (x - x')g \in \mathbb{Z}^k$이다. 그런데 $\lVert w - w' \rVert \le \lVert w \rVert + \lVert w' \rVert \le 2\rho < 1$이므로 $w - w'$의 성분은 모두 절댓값이 $1$보다 작은 정수, 곧 $0$이다. $\sum (l_i - l'_i)v_i = 0$이고 $v_1, \dots, v_k$는 일차독립이므로 모든 $i$에서 $l_i = l'_i$이다.

(크기) 겹침 없으므로 $|P| = (2M_1 + 1) \cdots (2M_k + 1)$이다. [[floor-function|바닥 함수]]의 (1)에 의해 $2M_i + 1 \ge M_i + 1 > \frac{\rho}{k\lambda_i} > 0$이므로
$$
\begin{aligned}
|P| &> \frac{\rho^k}{k^k\,\lambda_1 \lambda_2 \cdots \lambda_k} \\
&\ge \frac{\rho^k N}{k^k(\sqrt{k})^k} = \Bigl(\frac{\rho}{k\sqrt{k}}\Bigr)^k N
\end{aligned}
$$
이다.

**(2)** $\Gamma$의 원소 가운데 $N$의 배수가 아닌 것 전체의 집합을 $\Gamma_0$이라 하자. 보어 집합의 (2)의 (iv)를 되풀이해 쓰면 $\operatorname{Bohr}(\Gamma, \rho) = \operatorname{Bohr}(\Gamma_0, \rho)$이다. $\Gamma_0 \ne \emptyset$이면 $\Gamma_1 = \Gamma_0$, $\Gamma_0 = \emptyset$이면 $\Gamma_1 = \{1\}$로 둔다. $N \ge 2$이므로 $1$은 $N$의 배수가 아니고, 어느 경우에나 $\operatorname{Bohr}(\Gamma_1, \rho) \subseteq \operatorname{Bohr}(\Gamma_0, \rho)$이다. $d = |\Gamma_1|$이라 하면 $1 \le d \le k$이다. (1)을 $\Gamma_1$의 원소를 늘어놓은 열에 쓰면, 차원이 $d$이고 겹침 없으며 $\operatorname{Bohr}(\Gamma_1, \rho)$에 포함되고
$$
|P| > \Bigl(\frac{\rho}{d\sqrt{d}}\Bigr)^d N
$$
인 $P$가 있다. $c = \frac{\rho}{k\sqrt{k}}$라 하자. $d \le k$이므로 $\frac{\rho}{d\sqrt{d}} \ge c$이고, $0 < c < 1$이므로
$$
\Bigl(\frac{\rho}{d\sqrt{d}}\Bigr)^d \ge c^d \ge c^k
$$
이다. 일반화 등차수열의 (7)을 $k - d$번 쓰면 같은 집합 $P$를 차원이 $k$이고 겹침 없는 일반화 등차수열로 적을 수 있다.
:::

## 예시와 반례

:::example[두 바퀴의 격자]
$N = 101$, $\Gamma = \{1, 10\}$, $\rho = \frac{1}{4}$이라 합시다. $g = \bigl(\frac{1}{101}, \frac{10}{101}\bigr)$이고, $v_1 = g$와 $v_2 = 10g - (0, 1) = \bigl(\frac{10}{101}, -\frac{1}{101}\bigr)$은 모두 $\mathfrak{L}$에 속합니다. 두 벡터는 직교하고 길이가 $\frac{\sqrt{101}}{101}$로 같습니다. 길이의 곱은 $\frac{1}{101}$, 곧 여부피와 같으므로 이 둘은 정사각형 격자 $\mathfrak{L}$을 정하고, 차례로 가장 짧은 벡터입니다. $\frac{\rho}{k\lambda_i} = \frac{\sqrt{101}}{8}$은 $1$과 $2$ 사이에 있으므로 $M_1 = M_2 = 1$입니다.

얻는 등차수열은 $\{l_1 \cdot [1] + l_2 \cdot [10] : |l_1|, |l_2| \le 1\}$, 곧 $\{[0], [\pm 1], [\pm 9], [\pm 10], [\pm 11]\}$이고 원소가 $9$개입니다. 정리가 보장하는 크기는 $\bigl(\frac{1}{8\sqrt{2}}\bigr)^2 \cdot 101 = \frac{101}{128}$보다 크다는 것뿐입니다.
:::

:::example[정리가 아무것도 주지 않는 경우]
$N = 13$, $\Gamma = \{1, 5\}$, $\rho = \frac{1}{4}$이면 격자에서 가장 짧은 벡터의 길이는 $\frac{\sqrt{13}}{13}$이고 $\frac{\rho}{k\lambda_i} = \frac{\sqrt{13}}{8} < 1$입니다. 그래서 $M_1 = M_2 = 0$이고 $P = \{[0]\}$입니다. 아래 어림도 $\frac{13}{128} < 1$이라 어긋나지 않습니다. 정리는 $k$와 $\rho$를 정해 두고 $N$을 크게 할 때 뜻이 있습니다.
:::

:::counterexample[N 이 소수가 아니면 (1)은 거짓일 수 있다]
$N = 4$, $\Gamma = \{2\}$, $\rho = \frac{2}{5}$라 합시다. $\delta_{\mathbb{Z}}\bigl(\frac{2x}{4}\bigr)$는 $x$가 짝수이면 $0$, 홀수이면 $\frac{1}{2}$이므로 보어 집합은 $\{[0], [2]\}$입니다. (1)의 꼴인 겹침 없는 $P = \{l \cdot [x_1] : |l| \le M_1\}$의 원소는 $2M_1 + 1$개, 곧 홀수 개이므로 이 보어 집합에 드는 것은 원소가 하나뿐입니다. 그런데 $\bigl(\frac{\rho}{1}\bigr)^1 N = \frac{8}{5} > 1$입니다. 증명에서 어긋나는 곳은 여부피입니다. $2 \cdot \frac{2}{4}$가 정수이므로 $\mathfrak{L}$에서 $\mathbb{Z}$의 지표는 $4$가 아니라 $2$입니다.
:::

## 확인 질문

:::check[$k = 1$이면 정리는 무엇을 말하나요?]
$\gamma$가 $N$의 배수가 아니면, $N$이 소수이므로 $\gamma x_1 \equiv 1 \pmod N$인 정수 $x_1$이 있습니다. 격자는 $\frac{1}{N}\mathbb{Z}$이고 가장 짧은 벡터의 길이는 $\frac{1}{N}$이므로 $M_1 = \lfloor \rho N \rfloor$입니다. $P$는 $|l| \le \rho N$인 $l \cdot [x_1]$ 전체이고, 이것은 보어 집합 전체와 같습니다. 크기는 $2\lfloor \rho N \rfloor + 1 > \rho N$입니다.
:::

:::check[증명에서 $\rho < \frac{1}{2}$은 어디에 쓰였나요?]
겹침 없다는 것을 보일 때만 쓰였습니다. $\lVert w - w' \rVert \le 2\rho < 1$이어야 정수점인 $w - w'$이 $0$이 됩니다. $P$가 보어 집합에 포함된다는 것과 $M_i$를 정하는 것에는 쓰이지 않았습니다.
:::
