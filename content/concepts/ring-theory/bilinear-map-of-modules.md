---
title: 가군의 쌍선형사상
title_en: Bilinear Map of Modules
aliases: [쌍선형사상, 가군 위의 쌍선형사상, R-쌍선형사상, bilinear map, R-bilinear map, module of bilinear maps, Bil]
kind: definition
field: ring-theory
msc: ["13C05", "15A63"]
level: undergrad
summary: "두 가군의 곱집합에서 가군으로 가는 함수로서 변수마다 준동형인 것이 쌍선형사상이다. 쌍선형사상 전체는 가군이고, M 에서 N 의 준동형의 가군 ModHom(N, P) 로 가는 준동형 전체의 가군과 동형이다. 합성과 생성원에서의 값을 다루고, 스칼라배처럼 자주 쓰는 예를 확인한다."
requires: [cartesian-product, field, ideal, vector-space-over-a-field, bilinear-map-over-a-field, module, module-homomorphism, module-of-homomorphisms, generated-submodule, quotient-module, direct-sum-of-modules, independence-and-basis-of-modules, free-module, modules-vector-spaces-and-abelian-groups, monic-relation-of-an-endomorphism]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tensor products 절(Section 00CV), Definition 00CW, algebra.tex:1705–1713; Lemma 00DE, algebra.tex:1905–1931"
    checked: original
    note: "Definition 00CW 는 한 변수를 고정할 때마다 다른 변수에 대해 R-선형이라는 것으로 정의하고, 정의역을 'viewed only as Cartesian product' 라고 밝힌다. 네 등식으로 쓴 이 항목의 정의와 같은 조건이다. Lemma 00DE 의 증명은 쌍선형사상 f 에 x 를 y → f(x, y) 로 보내는 준동형을 짝짓고 거꾸로도 보인다. (2)의 (ii)의 짝짓기가 이것이며, 출처는 텐서곱에서 나가는 준동형의 가군과 바로 이어서 말하고 이 항목은 쌍선형사상 전체의 가군을 사이에 둔다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 4절, p.191"
    checked: original
    note: "출처는 M 과 N 의 생성원 집합이 있으면 쌍선형사상은 그 짝들에서의 값으로 정해진다고 말하고, 생성원 사이의 관계식이 그 값들에 조건을 준다고 덧붙인다. (4)가 앞의 말이고, (5)는 기저여서 조건이 없는 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $M'$, $N$, $N'$, $P$, $P'$이 $R$-가군이라 하자. $M \times N$은 [[cartesian-product|곱집합]]이다. $R$-준동형과 동형사상은 [[module-homomorphism|가군 준동형]]의 것이고, $\operatorname{ModHom}_R(N, P)$와 그 연산은 [[module-of-homomorphisms|준동형의 가군]]의 것, $R$-일차결합은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. $M \times N$ 위의 함수 $\beta$의 $(x, y)$에서의 값을 $\beta(x, y)$로 쓴다.

**쌍선형사상.** 함수 $\beta : M \times N \to P$가 **$R$-쌍선형사상**($R$-bilinear map), 줄여서 **쌍선형사상**인 것은 정확히 모든 $x, x' \in M$, $y, y' \in N$, $r \in R$에서
$$
\begin{aligned}
\beta(x + x', y) &= \beta(x, y) + \beta(x', y), \\
\beta(rx, y) &= r\,\beta(x, y), \\
\beta(x, y + y') &= \beta(x, y) + \beta(x, y'), \\
\beta(x, ry) &= r\,\beta(x, y)
\end{aligned}
$$
일 때이다. 곧 $y \in N$마다 $x$에서의 값이 $\beta(x, y)$인 함수 $M \to P$가 $R$-준동형이고, $x \in M$마다 $y$에서의 값이 $\beta(x, y)$인 함수 $N \to P$가 $R$-준동형일 때이다.

**쌍선형사상의 가군.** $M \times N$에서 $P$로의 쌍선형사상 전체의 집합을 $\operatorname{Bil}_R(M \times N, P)$로 쓴다. $\beta, \gamma \in \operatorname{Bil}_R(M \times N, P)$와 $r \in R$에 대하여 $\beta + \gamma$와 $r\beta$는 모든 $(x, y)$에서
$$
\begin{aligned}
(\beta + \gamma)(x, y) &= \beta(x, y) + \gamma(x, y), \\
(r\beta)(x, y) &= r\,\beta(x, y)
\end{aligned}
$$
인 함수 $M \times N \to P$이다.

다음이 성립한다. (1)에서 $\beta \in \operatorname{Bil}_R(M \times N, P)$이다.

1. (계산) $x \in M$, $y \in N$이면 $\beta(0_M, y) = 0_P = \beta(x, 0_N)$이고 $\beta(-x, y) = -\beta(x, y) = \beta(x, -y)$이다. $m$, $n$이 $0$ 이상인 정수이고 $x_1, \dots, x_m \in M$, $y_1, \dots, y_n \in N$, $a_1, \dots, a_m, b_1, \dots, b_n \in R$이면
   $$
   \begin{aligned}
   &\beta\Bigl(\sum_{i=1}^{m} a_i x_i,\ \sum_{j=1}^{n} b_j y_j\Bigr) \\
   &\quad = \sum_{i=1}^{m} \sum_{j=1}^{n} a_i b_j\,\beta(x_i, y_j)
   \end{aligned}
   $$
   이다.
2. (가군)
   - (i) $\operatorname{Bil}_R(M \times N, P)$는 위의 연산으로 $R$-가군이다. 그 영원은 모든 값이 $0_P$인 함수이다.
   - (ii) (한 변수씩 넣기) $\beta \in \operatorname{Bil}_R(M \times N, P)$와 $x \in M$에 대하여 $y$에서의 값이 $\beta(x, y)$인 함수를 $\beta_x : N \to P$로 쓰면, $x$에서의 값이 $\beta_x$인 함수는 $M$에서 $\operatorname{ModHom}_R(N, P)$로의 $R$-준동형이다. $H = \operatorname{ModHom}_R(N, P)$로 두고 $\beta$를 이 준동형으로 보내는 함수
     $$
     \begin{aligned}
     \Theta :\ &\operatorname{Bil}_R(M \times N, P) \\
     &\to \operatorname{ModHom}_R(M, H)
     \end{aligned}
     $$
     는 $R$-가군의 동형사상이다. 그 역함수는 $\gamma$를 $(x, y)$에서의 값이 $\gamma(x)(y)$인 쌍선형사상으로 보낸다.
3. (합성과 자리 바꾸기)
   - (i) $\varphi : M' \to M$, $\psi : N' \to N$, $\theta : P \to P'$이 $R$-준동형이고 $\beta \in \operatorname{Bil}_R(M \times N, P)$이면, $(x', y')$에서의 값이 $\theta\bigl(\beta(\varphi(x'), \psi(y'))\bigr)$인 함수 $M' \times N' \to P'$은 쌍선형사상이다. $\beta$를 이 쌍선형사상으로 보내는 함수는 $\operatorname{Bil}_R(M \times N, P)$에서 $\operatorname{Bil}_R(M' \times N', P')$으로의 $R$-준동형이다.
   - (ii) $\beta \in \operatorname{Bil}_R(M \times N, P)$이면 $(y, x)$에서의 값이 $\beta(x, y)$인 함수 $N \times M \to P$는 쌍선형사상이다.
4. (생성원에서의 값) $E \subseteq M$, $F \subseteq N$이고, $M$의 모든 원소가 $E$의 원소로 된 유한한 길이의 열의 $R$-일차결합이며 $N$의 모든 원소가 $F$의 원소로 된 유한한 길이의 열의 $R$-일차결합이라 하자. $\beta, \gamma \in \operatorname{Bil}_R(M \times N, P)$이고 모든 $x \in E$, $y \in F$에서 $\beta(x, y) = \gamma(x, y)$이면 $\beta = \gamma$이다.
5. (기저에서의 값) $m$, $n$이 $0$ 이상인 정수이고 $b_1, \dots, b_m$이 $M$의 [[independence-and-basis-of-modules|기저]], $c_1, \dots, c_n$이 $N$의 기저라 하자. $1 \le i \le m$, $1 \le j \le n$인 $(i, j)$마다 $p_{ij} \in P$가 정해져 있으면, 모든 $i$, $j$에서 $\beta(b_i, c_j) = p_{ij}$인 $\beta \in \operatorname{Bil}_R(M \times N, P)$가 정확히 하나 있다.
6. (자주 쓰는 쌍선형사상)
   - (i) 스칼라배, 곧 $(r, x)$에서의 값이 $rx$인 함수 $R \times M \to M$은 쌍선형사상이다. 특히 $R$의 곱셈 $R \times R \to R$는 쌍선형사상이다.
   - (ii) $(\alpha, x)$에서의 값이 $\alpha(x)$인 함수 $\operatorname{ModHom}_R(M, N) \times M \to N$은 쌍선형사상이다.
   - (iii) $I$가 $R$의 [[ideal|아이디얼]]이고 $IM$이 [[monic-relation-of-an-endomorphism|아이디얼과 가군의 곱]]이라 하자. 모든 $r \in R$, $x \in M$에서 $(r + I, x)$에서의 값이 $rx + IM$인 함수 $R/I \times M \to M/IM$이 정확히 하나 있고, 그것은 쌍선형사상이다. $R/I$와 $M/IM$은 [[quotient-module|몫가군]]이다.
7. (체 위에서) $R$가 [[field|체]] $F$이면 $M$, $N$, $P$는 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이고, 함수 $M \times N \to P$가 위의 뜻에서 쌍선형사상인 것은 정확히 [[bilinear-map-over-a-field|체 위의 쌍선형사상]]일 때이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $M'$, $N$, $N'$, $P$, $P'$ be $R$-modules. $M \times N$ is the Cartesian product. $R$-homomorphisms and isomorphisms are those of module homomorphisms, $\operatorname{ModHom}_R(N, P)$ with its operations is that of the module of homomorphisms, and $R$-linear combinations are those of generated submodules. The value of a function $\beta$ on $M \times N$ at $(x, y)$ is written $\beta(x, y)$.

**Bilinear maps.** A function $\beta : M \times N \to P$ is an **$R$-bilinear map**, or simply a **bilinear map**, exactly when
$$
\begin{aligned}
\beta(x + x', y) &= \beta(x, y) + \beta(x', y), \\
\beta(rx, y) &= r\,\beta(x, y), \\
\beta(x, y + y') &= \beta(x, y) + \beta(x, y'), \\
\beta(x, ry) &= r\,\beta(x, y)
\end{aligned}
$$
for all $x, x' \in M$, $y, y' \in N$, $r \in R$. That is, for each $y \in N$ the function $M \to P$ with value $\beta(x, y)$ at $x$ is an $R$-homomorphism, and for each $x \in M$ the function $N \to P$ with value $\beta(x, y)$ at $y$ is an $R$-homomorphism.

**The module of bilinear maps.** The set of all bilinear maps from $M \times N$ to $P$ is written $\operatorname{Bil}_R(M \times N, P)$. For $\beta, \gamma \in \operatorname{Bil}_R(M \times N, P)$ and $r \in R$, $\beta + \gamma$ and $r\beta$ are the functions $M \times N \to P$ with
$$
\begin{aligned}
(\beta + \gamma)(x, y) &= \beta(x, y) + \gamma(x, y), \\
(r\beta)(x, y) &= r\,\beta(x, y)
\end{aligned}
$$
for all $(x, y)$.

The following hold. In (1), $\beta \in \operatorname{Bil}_R(M \times N, P)$.

1. (Computation) If $x \in M$ and $y \in N$, then $\beta(0_M, y) = 0_P = \beta(x, 0_N)$ and $\beta(-x, y) = -\beta(x, y) = \beta(x, -y)$. If $m$, $n$ are integers $\ge 0$ and $x_1, \dots, x_m \in M$, $y_1, \dots, y_n \in N$, $a_1, \dots, a_m, b_1, \dots, b_n \in R$, then
   $$
   \begin{aligned}
   &\beta\Bigl(\sum_{i=1}^{m} a_i x_i,\ \sum_{j=1}^{n} b_j y_j\Bigr) \\
   &\quad = \sum_{i=1}^{m} \sum_{j=1}^{n} a_i b_j\,\beta(x_i, y_j).
   \end{aligned}
   $$
2. (Module)
   - (i) $\operatorname{Bil}_R(M \times N, P)$ is an $R$-module under the operations above. Its zero element is the function all of whose values are $0_P$.
   - (ii) (One variable at a time) For $\beta \in \operatorname{Bil}_R(M \times N, P)$ and $x \in M$, write $\beta_x : N \to P$ for the function with value $\beta(x, y)$ at $y$; then the function with value $\beta_x$ at $x$ is an $R$-homomorphism from $M$ to $\operatorname{ModHom}_R(N, P)$. With $H = \operatorname{ModHom}_R(N, P)$, the function
     $$
     \begin{aligned}
     \Theta :\ &\operatorname{Bil}_R(M \times N, P) \\
     &\to \operatorname{ModHom}_R(M, H)
     \end{aligned}
     $$
     sending $\beta$ to this homomorphism is an isomorphism of $R$-modules. Its inverse sends $\gamma$ to the bilinear map with value $\gamma(x)(y)$ at $(x, y)$.
3. (Composition and exchanging the variables)
   - (i) If $\varphi : M' \to M$, $\psi : N' \to N$, $\theta : P \to P'$ are $R$-homomorphisms and $\beta \in \operatorname{Bil}_R(M \times N, P)$, then the function $M' \times N' \to P'$ with value $\theta\bigl(\beta(\varphi(x'), \psi(y'))\bigr)$ at $(x', y')$ is a bilinear map. The function sending $\beta$ to this bilinear map is an $R$-homomorphism from $\operatorname{Bil}_R(M \times N, P)$ to $\operatorname{Bil}_R(M' \times N', P')$.
   - (ii) If $\beta \in \operatorname{Bil}_R(M \times N, P)$, then the function $N \times M \to P$ with value $\beta(x, y)$ at $(y, x)$ is a bilinear map.
4. (Values on generators) Let $E \subseteq M$ and $F \subseteq N$, and suppose that every element of $M$ is an $R$-linear combination of a finite sequence of elements of $E$ and every element of $N$ is an $R$-linear combination of a finite sequence of elements of $F$. If $\beta, \gamma \in \operatorname{Bil}_R(M \times N, P)$ and $\beta(x, y) = \gamma(x, y)$ for all $x \in E$ and $y \in F$, then $\beta = \gamma$.
5. (Values on bases) Let $m$, $n$ be integers $\ge 0$, $b_1, \dots, b_m$ a basis of $M$ and $c_1, \dots, c_n$ a basis of $N$. If $p_{ij} \in P$ is given for each $(i, j)$ with $1 \le i \le m$ and $1 \le j \le n$, then there is exactly one $\beta \in \operatorname{Bil}_R(M \times N, P)$ with $\beta(b_i, c_j) = p_{ij}$ for all $i$, $j$.
6. (Frequently used bilinear maps)
   - (i) Scalar multiplication, that is, the function $R \times M \to M$ with value $rx$ at $(r, x)$, is a bilinear map. In particular the multiplication $R \times R \to R$ of $R$ is a bilinear map.
   - (ii) The function $\operatorname{ModHom}_R(M, N) \times M \to N$ with value $\alpha(x)$ at $(\alpha, x)$ is a bilinear map.
   - (iii) Let $I$ be an ideal of $R$ and let $IM$ be the product of the ideal and the module. There is exactly one function $R/I \times M \to M/IM$ whose value at $(r + I, x)$ is $rx + IM$ for all $r \in R$ and $x \in M$, and it is a bilinear map. $R/I$ and $M/IM$ are quotient modules.
7. (Over a field) If $R$ is a field $F$, then $M$, $N$, $P$ are vector spaces over $F$ by (1) of modules, vector spaces and abelian groups, and a function $M \times N \to P$ is a bilinear map in the sense above exactly when it is a bilinear map over a field.
:::

## 직관

곱셈은 두 수를 받아 한 수를 내놓고, 한쪽을 고정하면 다른 쪽에 대해 덧셈과 스칼라배를 지킵니다. 쌍선형사상은 이 성질만 남긴 것입니다. 스칼라와 원소의 곱, 준동형에 원소를 넣는 것, 두 벡터로 만드는 행렬식이 모두 이런 함수입니다.

변수가 둘이지만 준동형의 이론을 새로 만들 필요는 없습니다. $x$를 먼저 넣으면 $y$를 기다리는 준동형 $\beta_x$가 남습니다. 그러면 $\beta$는 $x$에 $\beta_x$를 짝짓는 준동형 하나와 같은 정보입니다. (2)의 (ii)가 이 말이고, 여기서 쓰는 것은 준동형 전체가 다시 가군을 이룬다는 사실입니다. 기저에서 값을 마음대로 줄 수 있다는 (5)도 준동형에 대한 같은 사실을 두 번 쓴 것입니다.

주의할 것은 정의역입니다. $M \times N$은 짝의 집합일 뿐이고 여기에 덧셈을 두지 않습니다. 짝끼리 성분마다 더하는 가군은 [[direct-sum-of-modules|직합]] $M \oplus N$이고, 거기서 나가는 준동형과 쌍선형사상은 다른 것입니다. 준동형은 두 변수에 함께 스칼라를 곱하면 값에 그 스칼라가 한 번 곱해지고, 쌍선형사상은 두 번 곱해집니다.

## 증명

:::idea
모든 진술을 한 변수를 고정한 준동형의 성질로 바꾼다. 두 변수가 만나는 곳에서는 스칼라의 순서를 바꿀 수 있다는 것, 곧 환이 가환이라는 것을 쓴다.
:::

:::hint
$r\beta$가 다시 쌍선형사상이려면 $(r\beta)(sx, y)$와 $s\,(r\beta)(x, y)$가 같아야 한다. 이때 $R$의 어떤 성질을 쓰는가?
:::

:::hint
(5)에서 먼저 $i$를 고정하고 $c_j$를 $p_{ij}$로 보내는 준동형 $N \to P$를 만들어 보라. 그다음 $b_i$를 어디로 보내면 되는가?
:::

:::proof
**정의.** 두 조건이 같은 말이라는 것은 $R$-준동형의 정의를 두 함수에 쓴 것이다.

**(1)** $y$를 고정한 함수와 $x$를 고정한 함수는 $R$-준동형이므로 [[module-homomorphism|가군 준동형]]의 (1)에 의해 $0$을 $0$으로, 덧셈의 역원을 덧셈의 역원으로 보낸다. 이것이 첫 문장이다. $y = \sum_{j=1}^{n} b_j y_j$로 두자. $y$를 고정한 함수에 같은 (1)을 쓰면 $\beta\bigl(\sum_i a_i x_i, y\bigr) = \sum_{i=1}^{m} a_i\,\beta(x_i, y)$이고, $x_i$를 고정한 함수에 쓰면 $\beta(x_i, y) = \sum_{j=1}^{n} b_j\,\beta(x_i, y_j)$이다. [[module|가군]]의 (2)의 (iv)에 의해 $a_i \sum_{j=1}^{n} b_j\,\beta(x_i, y_j) = \sum_{j=1}^{n} a_i b_j\,\beta(x_i, y_j)$이므로 식을 얻는다.

**(2)** (i) $\beta, \gamma \in \operatorname{Bil}_R(M \times N, P)$이고 $r \in R$라 하자. $y \in N$을 고정하면 $x$에서의 값이 $\beta(x, y)$, $\gamma(x, y)$인 두 함수는 $\operatorname{ModHom}_R(M, P)$의 원소이고, $x$에서의 값이 $(\beta + \gamma)(x, y)$, $(r\beta)(x, y)$인 함수는 그 가군에서 만든 합과 스칼라배이다. 따라서 이들도 $R$-준동형이다($r\,\beta(sx, y) = rs\,\beta(x, y) = s\,r\,\beta(x, y)$에서 $R$가 가환이라는 것이 쓰인다). $x$를 고정한 함수도 $\operatorname{ModHom}_R(N, P)$에서 마찬가지이다. 곧 $\beta + \gamma$와 $r\beta$는 쌍선형사상이다. 모든 값이 $0_P$인 함수는 정의의 네 등식을 만족하므로 쌍선형사상이고, $(-1)\beta$는 모든 $(x, y)$에서의 값이 $-\beta(x, y)$인 쌍선형사상이다. 덧셈의 결합법칙과 교환법칙, 영원과 역원의 조건, 스칼라배의 네 조건은 모두 $(x, y)$에서의 값으로 확인하는 등식이고, $P$가 $R$-가군이므로 값에서 성립한다.

(ii) $\beta_x$는 $x$를 고정한 함수이므로 $\operatorname{ModHom}_R(N, P)$의 원소이다. $x, x' \in M$, $r \in R$이면 모든 $y \in N$에서
$$
\begin{aligned}
\beta_{rx + x'}(y) &= \beta(rx + x', y) \\
&= r\,\beta(x, y) + \beta(x', y) \\
&= (r\beta_x + \beta_{x'})(y)
\end{aligned}
$$
이다. 곧 $\beta_{rx + x'} = r\beta_x + \beta_{x'}$이므로 가군 준동형의 (2)에 의해 $x$를 $\beta_x$로 보내는 함수는 $R$-준동형이다. 이것이 $\Theta(\beta)$이고, $\Theta(\beta)(x)(y) = \beta(x, y)$이다. $\beta, \gamma \in \operatorname{Bil}_R(M \times N, P)$이고 $r \in R$이면 모든 $x$, $y$에서
$$
\begin{aligned}
&\Theta(r\beta + \gamma)(x)(y) \\
&\quad = r\,\beta(x, y) + \gamma(x, y) \\
&\quad = \bigl(r\,\Theta(\beta) + \Theta(\gamma)\bigr)(x)(y)
\end{aligned}
$$
이므로 $\Theta$는 $R$-준동형이다.

$\gamma : M \to \operatorname{ModHom}_R(N, P)$가 $R$-준동형이라 하고 $\beta(x, y) = \gamma(x)(y)$로 두자. $x$를 고정한 함수는 $\gamma(x)$이므로 $R$-준동형이다. $\gamma(rx + x') = r\gamma(x) + \gamma(x')$의 $y$에서의 값을 읽으면 $\beta(rx + x', y) = r\,\beta(x, y) + \beta(x', y)$이므로 $y$를 고정한 함수도 $R$-준동형이다. 따라서 $\beta$는 쌍선형사상이고 $\Theta(\beta) = \gamma$이다. 거꾸로 $\Theta(\beta)$에서 이렇게 얻는 쌍선형사상은 $(x, y)$에서의 값이 $\Theta(\beta)(x)(y) = \beta(x, y)$이므로 $\beta$이다. 따라서 $\Theta$는 전단사이고 역함수는 진술의 것이다.

**(3)** (i) $y' \in N'$을 고정하면 이 함수는 $\varphi$, $y = \psi(y')$을 고정한 함수 $M \to P$, $\theta$의 합성이고, $x'$을 고정하면 $\psi$, $x = \varphi(x')$을 고정한 함수 $N \to P$, $\theta$의 합성이다. 가군 준동형의 (3)에 의해 둘 다 $R$-준동형이다. $\beta$를 이 쌍선형사상으로 보내는 함수가 $R$-준동형인 것은, $(x', y')$에서의 값에서
$$
\begin{aligned}
&\theta\bigl((r\beta + \gamma)(\varphi(x'), \psi(y'))\bigr) \\
&\quad = r\,\theta\bigl(\beta(\varphi(x'), \psi(y'))\bigr) \\
&\qquad + \theta\bigl(\gamma(\varphi(x'), \psi(y'))\bigr)
\end{aligned}
$$
이기 때문이다. (ii) 정의의 네 등식에서 두 변수의 역할이 같다.

**(4)** $x \in M$, $y \in N$이라 하자. 가정에 의해 $E$의 원소의 열 $x_1, \dots, x_m$과 $F$의 원소의 열 $y_1, \dots, y_n$, 스칼라 $a_i$, $b_j$가 있어 $x = \sum_i a_i x_i$, $y = \sum_j b_j y_j$이다. (1)의 식의 오른쪽은 $\beta$와 $\gamma$에서 같으므로 $\beta(x, y) = \gamma(x, y)$이다.

**(5)** $1 \le i \le m$마다 [[free-module|자유 가군]]의 (2)에 의해 모든 $j$에서 $\gamma_i(c_j) = p_{ij}$인 $R$-준동형 $\gamma_i : N \to P$가 정확히 하나 있다. 같은 (2)를 $M$과 가군 $\operatorname{ModHom}_R(N, P)$에 쓰면 모든 $i$에서 $\gamma(b_i) = \gamma_i$인 $R$-준동형 $\gamma : M \to \operatorname{ModHom}_R(N, P)$가 있다. (2)의 (ii)에 의해 $(x, y)$에서의 값이 $\gamma(x)(y)$인 $\beta$는 쌍선형사상이고 $\beta(b_i, c_j) = \gamma_i(c_j) = p_{ij}$이다. 기저는 가군을 생성하므로, 그런 쌍선형사상이 하나뿐인 것은 (4)에서 나온다.

**(6)** (i) 네 등식은 차례로 가군의 정의의 (ii), (i), (iii)과, (1)의 (v)의 $r(sx) = s(rx)$이다. $M = R$로 두면 $R$의 곱셈이다. (ii) $\alpha$에 대한 두 등식은 준동형의 가군의 연산의 정의이고, $x$에 대한 두 등식은 $\alpha$가 $R$-준동형이라는 것이다. (iii) $R/I$의 원소는 모두 $r + I$의 꼴이므로 그런 함수는 많아야 하나이다. $r + I = s + I$이면 [[quotient-module|몫가군]]의 (2)에 의해 $r - s \in I$이고, [[monic-relation-of-an-endomorphism|아이디얼과 가군의 곱]]의 (1)의 (i)에 의해 $rx - sx = (r - s)x \in IM$이므로 $rx + IM = sx + IM$이다. 따라서 그런 함수가 있다. 몫가군의 연산은 대표로 계산하므로, 이 함수의 네 등식은 (i)의 네 등식의 양쪽에 $IM$을 더해 $M/IM$에서 읽은 것이다.

**(7)** $F$-가군의 덧셈과 스칼라배가 벡터공간의 것이므로, 두 정의는 같은 네 등식이다.
:::

## 예시와 반례

:::example[두 벡터의 행렬식]
$x, y \in R^2$에 $x_1y_2 - x_2y_1$을 대응시키는 함수 $\delta : R^2 \times R^2 \to R$는 쌍선형사상입니다. $y$를 고정하면 $x$의 성분에 상수를 곱해 더한 것이고, $x$를 고정해도 그렇습니다. 표준기저에서의 값은 $\delta(e_1, e_1) = \delta(e_2, e_2) = 0$, $\delta(e_1, e_2) = 1$, $\delta(e_2, e_1) = -1$입니다. (5)에 의해 이 네 값을 갖는 쌍선형사상은 $\delta$뿐입니다. (2)의 (ii)의 $\delta_x$는 $y$를 $x_1y_2 - x_2y_1$로 보내는 준동형입니다.
:::

:::example[법이 다른 두 순환군]
$\mathbb{Z}$-가군 $\mathbb{Z}_4$와 $\mathbb{Z}_6$에서 $\mathbb{Z}_2$로 가는 쌍선형사상을 모두 찾아봅시다. $[a]_4 = a\,[1]_4$, $[b]_6 = b\,[1]_6$이므로 (4)에 의해 $\beta([1]_4, [1]_6)$이 $\beta$를 정합니다. 이 값이 $[0]_2$이면 $\beta$의 값은 모두 $[0]_2$입니다. $[1]_2$이면 $\beta([a]_4, [b]_6) = [ab]_2$여야 합니다. $a$를 $4$의 배수만큼, $b$를 $6$의 배수만큼 바꾸어도 $ab$가 홀수인지 짝수인지는 그대로이므로 이런 함수가 있고, 네 등식도 성립합니다. 쌍선형사상은 이 둘입니다.
:::

:::counterexample[곱셈은 직합에서 나가는 준동형이 아니다]
$\mathbb{Z}$의 곱셈 $\mu(x, y) = xy$는 (6)의 (i)에 의해 쌍선형사상입니다. $\mathbb{Z} \oplus \mathbb{Z}$에서 짝을 성분마다 더해 봅시다. $(1, 1)$을 두 번 더한 $(2, 2)$에서 곱은 $4$인데, $(1, 1)$에서의 곱을 두 번 더하면 $2$입니다. 그래서 곱셈은 직합에서 나가는 준동형이 아닙니다. 일반적으로 쌍선형사상 $\beta$가 성분마다의 덧셈까지 지키면 $\beta(x, y) = \beta(x, 0) + \beta(0, y) = 0$입니다. 두 성질을 함께 갖는 것은 모든 값이 $0$인 함수뿐입니다.
:::

:::counterexample[쌍선형사상의 값 전체는 부분가군이 아닐 수 있다]
$x, y \in \mathbb{Z}^2$에 $(x_1y_1, x_1y_2, x_2y_1, x_2y_2) \in \mathbb{Z}^4$를 대응시키는 함수는 쌍선형사상입니다. 그 값 $(p, q, s, t)$는 모두 $pt = qs$를 만족합니다. $(1, 0, 0, 0)$은 $x = y = e_1$에서의 값이고 $(0, 0, 0, 1)$은 $x = y = e_2$에서의 값이지만, 둘의 합 $(1, 0, 0, 1)$에서는 $pt = 1$, $qs = 0$이므로 값이 아닙니다. 준동형의 상은 늘 부분가군이지만 쌍선형사상의 값 전체는 덧셈에 대해 닫혀 있지 않을 수 있습니다.
:::

## 확인 질문

:::check[$\beta$가 쌍선형사상이면 $\beta(rx, ry)$는 $\beta(x, y)$의 몇 배인가?]
$r^2$배입니다. 첫째 변수에서 $r$이 한 번 나오고 둘째 변수에서 한 번 더 나옵니다. $x$와 $y$에 함께 $r$을 곱했을 때 값에 $r$이 한 번만 곱해지는 준동형과 다른 점입니다.
:::

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}_2$와 $\mathbb{Z}_3$에서 $\mathbb{Z}$-가군 $P$로 가는 쌍선형사상은 무엇이 있는가?]
모든 값이 $0_P$인 것뿐입니다. $\beta(x, y) = 3\beta(x, y) - 2\beta(x, y) = \beta(x, 3y) - \beta(2x, y)$이고, $\mathbb{Z}_3$에서 $3y = 0$, $\mathbb{Z}_2$에서 $2x = 0$이므로 (1)에 의해 두 항이 모두 $0_P$입니다. $P$가 무엇이든 같습니다.
:::
