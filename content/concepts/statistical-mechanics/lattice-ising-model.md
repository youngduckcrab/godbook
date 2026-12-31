---
title: 격자 위의 이징 모형과 경계 조건
title_en: The Ising Model on the Lattice and Boundary Conditions
aliases: [격자의 이징 모형, 상자, 자유 경계 조건, 플러스 경계 조건, 마이너스 경계 조건, 열린 상자의 이징 모형, lattice Ising model, plus boundary condition, free boundary condition, boundary condition]
kind: definition
field: statistical-mechanics
msc: ["82B20", "60K35"]
level: undergrad
summary: 격자의 유한한 영역에 이징 모형을 놓고, 바깥 스핀의 값을 미리 정한 것을 경계 조건이라 한다. 바깥 스핀은 가장자리의 외부장으로 들어간다. 평행이동과 스핀 뒤집기에 대한 대칭, 경계가 분배함수에 주는 영향의 크기, 경계 조건과 영역의 비교를 보인다.
requires: [examples-of-networks, graph, subgraph, ising-model-on-a-finite-graph, finite-gibbs-distribution, griffiths-first-inequality, griffiths-second-inequality, fkg-inequality, holley-inequality, ising-boundary-monotonicity, sum-over-a-finite-set, number-of-functions, finite-set, number-of-elements-is-unique, natural-logarithm, laws-of-exponential-function, hyperbolic-tangent-and-inverses, hyperbolic-cosine-and-sine, absolute-value]
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.1.1 소절, 식 (1.1)과 경계 조건의 정의 (p.3); 4.3절, Exercise 39 (p.49)"
    checked: original
    note: "출처는 유한 그래프의 안쪽 경계에 놓인 스핀의 값을 고정하는 것으로 경계 조건을 정하고, 1.1.1 소절에서는 외부장을 두지 않는다. 외부장이 있는 해밀토니안은 Exercise 39에 나온다. 이 항목은 영역 바로 바깥의 스핀을 고정하고, 바깥 스핀에 값 0 을 허락해 자유 경계 조건을 같은 틀에 넣으며, 외부장을 더한다. 플러스와 마이너스 경계 조건에서는 영역을 한 겹 줄여 읽으면 같은 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$d$는 자연수, $\beta$는 $0$ 이상인 실수, $h$는 실수이다. 격자 $\mathbb{Z}^d$, $\|x\|_1$, $e_i$와 원소 $0$은 [[examples-of-networks|회로망의 예]]의 (3)의 것이다. $\mathbb{Z}^d$의 원소는 $\{1, \dots, d\}$에서 $\mathbb{Z}$로의 함수이고 $x$의 $i$번째 좌표를 $x(i)$로 쓴다.

**격자의 변과 상자.** $\|x - y\|_1 = 1$인 두 점을 **이웃**이라 하고, 이웃한 두 점의 집합 $\{x, y\}$ 전체의 집합을 $\mathbb{E}^d$로 쓴다. $\Lambda$가 $\mathbb{Z}^d$의 유한 부분집합일 때, 두 끝이 모두 $\Lambda$에 있는 변의 집합을 $\mathbb{E}_{\Lambda}$로, 한 끝만 $\Lambda$에 있는 변의 집합을 $\delta(\Lambda)$로 쓴다. $\Lambda \ne \emptyset$이면 $G_{\Lambda} = (\Lambda, \mathbb{E}_{\Lambda})$는 [[graph|그래프]]이다. $n$이 $0$ 이상인 정수일 때
$$
\begin{aligned}
\Lambda_n = \{x \in \mathbb{Z}^d :\ &\text{모든 } i \text{에서} \\
&|x(i)| \le n\}
\end{aligned}
$$
을 **상자**(box)라 한다. $S_0 = \Lambda_0 = \{0\}$, $n \ge 1$이면 $S_n = \Lambda_n - \Lambda_{n-1}$로 쓴다.

**경계 조건.** $\Lambda$가 $\mathbb{Z}^d$의 공집합이 아닌 유한 부분집합일 때, 함수 $\eta : \mathbb{Z}^d - \Lambda \to \{-1, 0, 1\}$을 $\Lambda$의 **경계 조건**(boundary condition)이라 한다. $x \in \Lambda$에서
$$
h^{\eta}_x = h + \beta \sum_{\substack{y \in \mathbb{Z}^d - \Lambda \\ \|x - y\|_1 = 1}} \eta(y)
$$
로 두고, 모든 변의 상호작용이 $\beta$이고 외부장이 $h^{\eta}$인 $G_{\Lambda}$ 위의 [[ising-model-on-a-finite-graph|이징 모형]]의 확률, 분배함수, 기댓값을
$$
\mu^{\eta}_{\Lambda;\beta,h}, \qquad Z^{\eta}_{\Lambda;\beta,h}, \qquad \langle f \rangle^{\eta}_{\Lambda;\beta,h}
$$
로 쓴다. 분명한 첨자는 줄인다. $\beta$를 **역온도**라 한다. 외부장 $h$에는 $\beta$를 곱하지 않는다. $\eta$의 값이 모두 $0$, 모두 $1$, 모두 $-1$이면 **자유**(free), **플러스**(plus), **마이너스**(minus) 경계 조건이라 하고 위첨자를 $\mathrm{f}$, $+$, $-$로 쓴다.

**국소 함수.** $F$가 $\Lambda$의 부분집합이고 $f : \{-1, 1\}^F \to \mathbb{R}$이면 $\langle f \rangle^{\eta}_{\Lambda}$는 $\sigma$에서의 값이 $f(\sigma|_F)$인 함수의 기댓값이다. 증가함수는 [[holley-inequality|홀리 부등식]]의 것이다.

다음이 성립한다. $\Lambda$, $\Lambda'$은 $\mathbb{Z}^d$의 공집합이 아닌 유한 부분집합이고 $\eta$는 $\Lambda$의 경계 조건이다.

1. (평행이동) $a \in \mathbb{Z}^d$이고 $\Lambda + a = \{x + a : x \in \Lambda\}$라 하자. $\eta_a(y) = \eta(y - a)$, $f_a(\sigma) = f(x \text{에서의 값이 } \sigma_{x + a} \text{인 배열})$로 두면
   $$
   \begin{aligned}
   Z^{\eta_a}_{\Lambda + a} &= Z^{\eta}_{\Lambda}, \\
   \langle f_a \rangle^{\eta_a}_{\Lambda + a} &= \langle f \rangle^{\eta}_{\Lambda}
   \end{aligned}
   $$
   이다. 여기서 $f : \{-1, 1\}^F \to \mathbb{R}$, $F \subseteq \Lambda$이고 $f_a$는 $\{-1, 1\}^{F + a}$ 위의 함수이다. 특히 $\langle \sigma_{A + a} \rangle^{+}_{\Lambda + a} = \langle \sigma_A \rangle^{+}_{\Lambda}$($A \subseteq \Lambda$)이고, $-$와 $\mathrm{f}$에서도 같다.
2. (개수와 경계의 영향)
   - (i) $|\mathbb{E}_{\Lambda}| \le d\,|\Lambda|$이고 $|\delta(\Lambda)| \le 2d\,|\Lambda|$이다. $|\Lambda_n| = (2n + 1)^d$이고 $|\delta(\Lambda_n)| = 2d(2n + 1)^{d-1}$이다.
   - (ii) $|\ln Z^{\eta}_{\Lambda} - \ln Z^{\mathrm{f}}_{\Lambda}| \le \beta\,|\delta(\Lambda)|$이다.
   - (iii) $(2\cosh h)^{|\Lambda|} \le Z^{\mathrm{f}}_{\Lambda} \le \exp(\beta\,|\mathbb{E}_{\Lambda}|)\,(2\cosh h)^{|\Lambda|}$이다.
3. (역온도 $0$) $\beta = 0$이면 모든 $\eta$와 $A \subseteq \Lambda$에서 $Z^{\eta}_{\Lambda} = (2\cosh h)^{|\Lambda|}$이고 $\langle \sigma_A \rangle^{\eta}_{\Lambda} = (\tanh h)^{|A|}$이다.
4. (스핀 뒤집기) $A \subseteq \Lambda$이면
   $$
   \begin{aligned}
   Z^{-\eta}_{\Lambda;\beta,-h} &= Z^{\eta}_{\Lambda;\beta,h}, \\
   \langle \sigma_A \rangle^{-\eta}_{\Lambda;\beta,-h} &= (-1)^{|A|} \langle \sigma_A \rangle^{\eta}_{\Lambda;\beta,h}
   \end{aligned}
   $$
   이다. $-\eta$는 $y$에서의 값이 $-\eta(y)$인 경계 조건이다.
5. (비교) $F \subseteq \Lambda$이고 $f$, $g : \{-1, 1\}^F \to \mathbb{R}$가 증가함수라 하자.
   - (i) $\langle f \rangle^{\eta}_{\Lambda}\langle g \rangle^{\eta}_{\Lambda} \le \langle fg \rangle^{\eta}_{\Lambda}$이다.
   - (ii) $\zeta$도 $\Lambda$의 경계 조건이고 모든 $y$에서 $\eta(y) \le \zeta(y)$이면 $\langle f \rangle^{\eta}_{\Lambda} \le \langle f \rangle^{\zeta}_{\Lambda}$이다.
   - (iii) $\Lambda \subseteq \Lambda'$이고 $\eta'$이 $\Lambda'$의 경계 조건이면
     $$
     \langle f \rangle^{-}_{\Lambda} \le \langle f \rangle^{\eta'}_{\Lambda'} \le \langle f \rangle^{+}_{\Lambda}
     $$
     이다. 특히 $\langle f \rangle^{+}_{\Lambda'} \le \langle f \rangle^{+}_{\Lambda}$이고 $\langle f \rangle^{-}_{\Lambda} \le \langle f \rangle^{-}_{\Lambda'}$이다.
   - (iv) $h \le h'$이면 $\langle f \rangle^{\eta}_{\Lambda;\beta,h} \le \langle f \rangle^{\eta}_{\Lambda;\beta,h'}$이다.
6. (외부장이 $0$ 이상일 때) $0 \le h \le h'$, $0 \le \beta \le \beta'$, $A \subseteq \Lambda \subseteq \Lambda'$이면
   $$
   \begin{aligned}
   0 \le \langle \sigma_A \rangle^{\mathrm{f}}_{\Lambda;\beta,h} &\le \langle \sigma_A \rangle^{+}_{\Lambda;\beta,h}, \\
   \langle \sigma_A \rangle^{\mathrm{f}}_{\Lambda;\beta,h} &\le \langle \sigma_A \rangle^{\mathrm{f}}_{\Lambda';\beta',h'}, \\
   \langle \sigma_A \rangle^{+}_{\Lambda;\beta,h} &\le \langle \sigma_A \rangle^{+}_{\Lambda;\beta',h'}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $d$ be a natural number, $\beta \ge 0$ and $h$ real. Points $x$ of the lattice $\mathbb{Z}^d$ are functions from $\{1, \dots, d\}$ to $\mathbb{Z}$, with coordinates $x(i)$.

Edges and boxes. Two points with $\|x - y\|_1 = 1$ are **neighbours**; $\mathbb{E}^d$ is the set of all sets $\{x, y\}$ of two neighbours. For a finite $\Lambda \subseteq \mathbb{Z}^d$ let $\mathbb{E}_\Lambda$ be the set of edges with both ends in $\Lambda$ and $\delta(\Lambda)$ the set of edges with exactly one end in $\Lambda$; if $\Lambda \ne \emptyset$, put $G_\Lambda = (\Lambda, \mathbb{E}_\Lambda)$. For an integer $n \ge 0$ the **box** $\Lambda_n$ is the set of $x$ with $|x(i)| \le n$ for all $i$. Put $S_0 = \Lambda_0 = \{0\}$ and $S_n = \Lambda_n - \Lambda_{n-1}$ for $n \ge 1$.

Boundary conditions. Let $\Lambda$ be a nonempty finite subset of $\mathbb{Z}^d$. A function $\eta : \mathbb{Z}^d - \Lambda \to \{-1, 0, 1\}$ is a **boundary condition** for $\Lambda$. Put $h^\eta_x = h + \beta\sum_{y \notin \Lambda,\, \|x-y\|_1 = 1}\eta(y)$ for $x \in \Lambda$. The probability, partition function and expectation of the Ising model on $G_\Lambda$ with all couplings equal to $\beta$ and field $h^\eta$ are written $\mu^\eta_{\Lambda;\beta,h}$, $Z^\eta_{\Lambda;\beta,h}$ and $\langle f \rangle^\eta_{\Lambda;\beta,h}$; clear subscripts are dropped. We call $\beta$ the **inverse temperature**; the field $h$ is not multiplied by $\beta$. If $\eta$ is constantly $0$, $1$ or $-1$ the boundary condition is **free**, **plus** or **minus**, with superscripts $\mathrm{f}$, $+$, $-$.

Local functions. If $F \subseteq \Lambda$ and $f : \{-1,1\}^F \to \mathbb{R}$, then $\langle f \rangle^\eta_\Lambda$ is the expectation of the function with value $f(\sigma|_F)$ at $\sigma$.

The following hold, where $\Lambda, \Lambda'$ are nonempty finite subsets of $\mathbb{Z}^d$ and $\eta$ is a boundary condition for $\Lambda$.

1. (Translation) For $a \in \mathbb{Z}^d$ put $\Lambda + a = \{x + a : x \in \Lambda\}$ and $\eta_a(y) = \eta(y - a)$, and for $f : \{-1,1\}^F \to \mathbb{R}$, $F \subseteq \Lambda$, let $f_a$ be the function on $\{-1,1\}^{F+a}$ whose value at $\sigma$ is the value of $f$ at the configuration $x \to \sigma_{x+a}$. Then $Z^{\eta_a}_{\Lambda+a} = Z^\eta_\Lambda$ and $\langle f_a \rangle^{\eta_a}_{\Lambda+a} = \langle f \rangle^\eta_\Lambda$. In particular $\langle \sigma_{A+a} \rangle^+_{\Lambda+a} = \langle \sigma_A \rangle^+_\Lambda$ for $A \subseteq \Lambda$, and likewise for $-$ and $\mathrm{f}$.
2. (Counting and the influence of the boundary)
   - (i) $|\mathbb{E}_\Lambda| \le d|\Lambda|$ and $|\delta(\Lambda)| \le 2d|\Lambda|$; $|\Lambda_n| = (2n+1)^d$ and $|\delta(\Lambda_n)| = 2d(2n+1)^{d-1}$.
   - (ii) $|\ln Z^\eta_\Lambda - \ln Z^{\mathrm{f}}_\Lambda| \le \beta|\delta(\Lambda)|$.
   - (iii) $(2\cosh h)^{|\Lambda|} \le Z^{\mathrm{f}}_\Lambda \le \exp(\beta|\mathbb{E}_\Lambda|)(2\cosh h)^{|\Lambda|}$.
3. (Inverse temperature $0$) If $\beta = 0$, then $Z^\eta_\Lambda = (2\cosh h)^{|\Lambda|}$ and $\langle \sigma_A \rangle^\eta_\Lambda = (\tanh h)^{|A|}$ for all $\eta$ and $A \subseteq \Lambda$.
4. (Flipping all spins) For $A \subseteq \Lambda$, $Z^{-\eta}_{\Lambda;\beta,-h} = Z^\eta_{\Lambda;\beta,h}$ and $\langle \sigma_A \rangle^{-\eta}_{\Lambda;\beta,-h} = (-1)^{|A|}\langle \sigma_A \rangle^\eta_{\Lambda;\beta,h}$, where $-\eta$ has the values $-\eta(y)$.
5. (Comparison) Let $F \subseteq \Lambda$ and let $f, g : \{-1,1\}^F \to \mathbb{R}$ be increasing.
   - (i) $\langle fg \rangle^\eta_\Lambda \ge \langle f \rangle^\eta_\Lambda\langle g \rangle^\eta_\Lambda$.
   - (ii) If $\zeta$ is a boundary condition for $\Lambda$ with $\eta(y) \le \zeta(y)$ for all $y$, then $\langle f \rangle^\eta_\Lambda \le \langle f \rangle^\zeta_\Lambda$.
   - (iii) If $\Lambda \subseteq \Lambda'$ and $\eta'$ is a boundary condition for $\Lambda'$, then $\langle f \rangle^-_\Lambda \le \langle f \rangle^{\eta'}_{\Lambda'} \le \langle f \rangle^+_\Lambda$. In particular $\langle f \rangle^+_{\Lambda'} \le \langle f \rangle^+_\Lambda$ and $\langle f \rangle^-_\Lambda \le \langle f \rangle^-_{\Lambda'}$.
   - (iv) If $h \le h'$, then $\langle f \rangle^\eta_{\Lambda;\beta,h} \le \langle f \rangle^\eta_{\Lambda;\beta,h'}$.
6. (Nonnegative field) If $0 \le h \le h'$, $0 \le \beta \le \beta'$ and $A \subseteq \Lambda \subseteq \Lambda'$, then $0 \le \langle \sigma_A \rangle^{\mathrm{f}}_{\Lambda;\beta,h} \le \langle \sigma_A \rangle^+_{\Lambda;\beta,h}$, $\langle \sigma_A \rangle^{\mathrm{f}}_{\Lambda;\beta,h} \le \langle \sigma_A \rangle^{\mathrm{f}}_{\Lambda';\beta',h'}$ and $\langle \sigma_A \rangle^+_{\Lambda;\beta,h} \le \langle \sigma_A \rangle^+_{\Lambda;\beta',h'}$.
:::

## 직관

무한한 격자에는 배열이 셀 수 없이 많아 가중치를 모두 더할 수 없습니다. 그래서 유한한 영역을 잘라 내고, 바깥은 어떤 모습으로 굳어 있다고 정해 둡니다. 바깥의 스핀은 영역 바로 옆에 있는 것만 안쪽과 맞닿으므로, 그 영향은 가장자리 점의 외부장을 $\beta$의 정수배만큼 바꾸는 것으로 다 적힙니다. 바깥에 아무것도 없는 것이 자유 경계 조건이고, 값 $0$이 그 역할을 합니다.

영역의 크기는 $n^d$만큼 자라는데 바깥과 맞닿는 변은 $n^{d-1}$만큼 자랍니다. 그래서 분배함수의 로그를 점의 개수로 나누면 경계 조건의 영향은 사라집니다. 그런데 한가운데 스핀의 평균까지 경계를 잊는지는 다른 문제입니다. 가장자리의 외부장이 조금씩 안쪽으로 전해져 가운데까지 닿을 수 있기 때문입니다.

(5)와 (6)은 앞에서 얻은 두 종류의 부등식을 격자의 말로 옮긴 것입니다. 증가함수에는 외부장의 부호를 묻지 않고, 스핀의 곱에는 외부장이 $0$ 이상이어야 합니다.

## 증명

:::idea
$\Lambda$를 큰 상자의 그래프 안에 넣으면 바깥 이웃이 모두 그 그래프의 점이 되고, 유한 그래프의 결과가 그대로 옮겨진다.
:::

:::hint
변 $\{x, x + e_i\}$는 쌍 $(x, i)$로 꼭 한 번씩 적힌다.
:::

:::proof
**(1)** $x$를 $x + a$로 보내는 함수는 $\Lambda$와 $\Lambda + a$ 사이의 전단사이고 이웃 관계를 보존한다(회로망의 예의 (3)의 (ii)). $\Lambda$ 밖의 $y$에는 $\Lambda + a$ 밖의 $y + a$가 대응하고 $\eta_a(y + a) = \eta(y)$이므로 외부장도 옮겨진다. 따라서 대응하는 배열의 가중치가 같다. $f = \sigma_A$이면 $f_a = \sigma_{A + a}$이다.

**(2)** (i) 이웃한 두 점의 차는 $e_i$이거나 $-e_i$이므로 $\mathbb{E}^d$의 변은 모두 $\{x, x + e_i\}$ 꼴이고, $(x, i)$는 변에 따라 하나로 정해진다. $\mathbb{E}_{\Lambda}$의 변에서는 $x \in \Lambda$이므로 $|\mathbb{E}_{\Lambda}| \le d|\Lambda|$이다. 점마다 이웃이 $2d$개이므로 $|\delta(\Lambda)| \le 2d|\Lambda|$이다. $|\Lambda_n| = (2n + 1)^d$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)이다. $\delta(\Lambda_n)$의 변은 $x \in \Lambda_n$, $x(i) = n$인 $\{x, x + e_i\}$이거나 $x \in \Lambda_n$, $x(i) = -n$인 $\{x, x - e_i\}$이다. $i$마다 두 가지가 $(2n + 1)^{d-1}$개씩이다.

(ii) $\eta$의 가중치를 자유 경계 조건의 가중치로 나눈 것은 $\exp\bigl(\beta\sum \sigma_x\eta(y)\bigr)$이다. 합은 $x \in \Lambda$이고 $y \notin \Lambda$인 $\{x, y\} \in \delta(\Lambda)$ 위의 것이고 항의 절댓값은 $1$ 이하이다. 따라서 이 비는 $\exp(-\beta|\delta(\Lambda)|)$ 이상 $\exp(\beta|\delta(\Lambda)|)$ 이하이고, 배열에 대하여 더한 뒤 로그를 취하면 결론이다.

(iii) $0 \le h$이면 [[griffiths-first-inequality|그리피스의 첫째 부등식]]의 (4)와 $1 \le \cosh \beta$에 의해 왼쪽 부등식이 성립한다. $h < 0$이면 [[ising-model-on-a-finite-graph|이징 모형]]의 (1)에 의해 $Z^{\mathrm{f}}_{\Lambda;\beta,h} = Z^{\mathrm{f}}_{\Lambda;\beta,-h}$이고 $\cosh$는 우함수이다. $\sigma_e \le 1$이므로 $\beta$일 때의 가중치는 $\beta = 0$일 때의 $\exp(\beta|\mathbb{E}_{\Lambda}|)$배 이하이고, 아래 (3)에 의해 오른쪽 부등식이 성립한다.

**(3)** 모든 변의 상호작용이 $0$이고 외부장이 $h$이다. 그리피스의 첫째 부등식의 (2)를 (4)의 $\mathcal{C}$에 쓴다. 변 $e$에서 $\tanh K_e = 0$이므로 변을 원소로 갖는 $\mathcal{D}$의 항은 $0$이다. 한 점 집합만으로 된 $\mathcal{D}$가 $o(\mathcal{D}) = A$를 만족하는 것은 $\mathcal{D} = \{\{x\} : x \in A\}$일 때뿐이다. 따라서 $\sum_{\sigma}\sigma_Aw(\sigma) = 2^{|\Lambda|}(\cosh h)^{|\Lambda|}(\tanh h)^{|A|}$이고, $A = \emptyset$으로 두면 분배함수이다.

**(4)** $-\eta$와 $-h$로 정한 외부장은 $-h^{\eta}$이다. 이징 모형의 (1)을 쓴다.

**(5)** $\Lambda'$과 그 점들의 이웃을 모두 포함하는 상자 $\Lambda_m$을 잡고($\Lambda'$을 말하지 않는 곳에서는 $\Lambda' = \Lambda$로 둔다) $G = G_{\Lambda_m}$이라 하자. 모든 변의 상호작용은 $\beta$이고 모든 점의 외부장은 $h$이다. $\Gamma_G(x)$($x \in \Lambda'$)는 $\mathbb{Z}^d$에서의 $x$의 이웃 전체이고 $G[\Lambda] = G_{\Lambda}$, $G[\Lambda'] = G_{\Lambda'}$이므로, $\langle f \rangle^{\eta}_{\Lambda}$는 $\eta$를 $\Lambda_m - \Lambda$로 제한한 경계 조건에 대한 [[ising-boundary-monotonicity|이징 모형의 단조성과 경계 조건]]의 기댓값이다. $\Lambda'$에서도 같다. (i)은 그 항목의 (1)을 $G_{\Lambda}$와 외부장 $h^{\eta}$에 쓴 것이고, (ii)는 (3), (iii)은 (4), (iv)는 (2)이다. $f$, $g$가 $\{-1, 1\}^F$에서 증가함수이면 $\{-1, 1\}^{\Lambda}$ 위의 함수로도 증가함수이다.

**(6)** 자유 경계 조건의 외부장은 $h$이고 플러스 경계 조건의 외부장은 $x$의 바깥 이웃의 개수 $k_x$에 대하여 $h + \beta k_x$이다. 모두 $0$ 이상이고, $h$와 $\beta$에 대하여 줄지 않는다. 첫째 줄은 그리피스의 첫째 부등식의 (4)와 [[griffiths-second-inequality|그리피스의 둘째 부등식]]의 (4)의 (i)이다. 둘째 줄은 $G_{\Lambda}$가 $G_{\Lambda'}$의 부분그래프이므로 둘째 부등식의 (4)의 (ii)와 (i)이고, 셋째 줄은 (i)이다.
:::

## 예시와 반례

:::example[점 하나로 된 영역]
$\Lambda = \Lambda_0 = \{0\}$이면 변이 없고 외부장은 $h + \beta s$입니다. $s$는 이웃 $2d$개의 $\eta$의 합입니다. 따라서 $\langle \sigma_0 \rangle^{\eta}_{\Lambda_0} = \tanh(h + \beta s)$이고, 플러스 경계 조건에서는 $\tanh(h + 2d\beta)$입니다. $|\delta(\Lambda_0)| = 2d$는 (2)의 (i)의 식에 $n = 0$을 넣은 것과 같습니다.
:::

:::example[평면의 상자]
$d = 2$, $n = 1$이면 $|\Lambda_1| = 9$, $|\mathbb{E}_{\Lambda_1}| = 12$, $|\delta(\Lambda_1)| = 12$입니다. 플러스 경계 조건에서 네 모퉁이의 외부장은 $h + 2\beta$, 변의 가운데 네 점의 외부장은 $h + \beta$, 가운데 점의 외부장은 $h$입니다.
:::

:::counterexample[자유 경계 조건은 영역을 키울 때 증가함수에서 단조가 아니다]
$h < 0$이고 $\beta > 0$이면 $\langle \sigma_0 \rangle^{\mathrm{f}}_{\Lambda_0} = \tanh h$입니다. $d = 1$에서 $0$과 $e_1$ 두 점으로 영역을 키우면, 뒤집어 보았을 때 이웃이 $0$을 함께 끌어내리므로 $\langle \sigma_0 \rangle^{\mathrm{f}}$는 더 작아집니다. $h > 0$이면 거꾸로 커집니다. (5)의 (iii)에 자유 경계 조건끼리의 비교가 없는 까닭입니다.
:::

## 확인 질문

:::check[h = 0이고 자유 경계 조건이면 가운데 스핀의 기댓값은 얼마인가?]
$0$입니다. (4)에서 $\eta = 0$, $h = 0$, $A = \{0\}$으로 두면 $\langle \sigma_0 \rangle^{\mathrm{f}}_{\Lambda} = -\langle \sigma_0 \rangle^{\mathrm{f}}_{\Lambda}$입니다. 플러스 경계 조건에서는 이 논증이 플러스를 마이너스로 바꾸므로, 두 값의 부호가 반대라는 것만 알려 줍니다.
:::

:::check[영역 밖 멀리 있는 스핀의 값은 기댓값에 영향을 주는가?]
주지 않습니다. $h^{\eta}_x$의 합에는 $\Lambda$의 점과 이웃인 바깥 점의 값만 나옵니다. $\eta$를 $\mathbb{Z}^d - \Lambda$ 전체에서 정한 것은 말을 간단히 하려는 것입니다.
:::
