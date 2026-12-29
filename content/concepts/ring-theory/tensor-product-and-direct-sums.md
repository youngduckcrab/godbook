---
title: 텐서곱과 직합
title_en: Tensor Products and Direct Sums
aliases: [텐서곱의 분배, 유한 받침 함수의 가군, 집합 위의 자유 가군과의 텐서곱, tensor product distributes over direct sums, tensor product with a free module, finitely supported functions]
kind: theorem
field: ring-theory
msc: ["13C05", "15A69"]
level: undergrad
summary: "텐서곱은 유한 직합과 바꿀 수 있다. 집합 X 위의 자유 가군과 N 의 텐서곱은 X 에서 N 으로 가는 유한 받침 함수의 가군이고, X 가 무한집합이어도 된다. 그래서 자유 가군과의 텐서곱은 단사와 완전열을 보존한다. 갈라지는 짧은 완전열은 텐서곱한 뒤에도 갈라진다."
requires: [injective-surjective-bijective, finite-preimages-lemma, sum-over-a-finite-set-in-an-abelian-group, module, module-homomorphism, kernel-and-image-of-module-homomorphism, direct-sum-of-modules, internal-direct-sum-of-submodules, free-module-on-a-set, exact-sequence-of-modules, split-exact-sequence, bilinear-map-of-modules, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-of-free-modules, symmetry-and-associativity-of-tensor-product]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tensor products 절(Section 00CV), Lemma 00CY, algebra.tex:1778–1802"
    checked: original
    note: "출처의 둘째 사상이 두 가군의 직합과 텐서곱을 바꾸는 동형사상이다. 증명은 생략되어 있다. (2)는 이것을 길이 n 인 열에 대해 증명한 것이다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 4절, Fact 4.7 의 2, p.192"
    checked: original
    note: "출처는 첨수의 집합이 유한하다고 가정하지 않고, 두 자유 가군의 기저를 묶은 것이 텐서곱의 기저라고 적는다. (5)가 집합 위의 자유 가군으로 적은 같은 내용이다. 출처는 이것을 텐서곱을 생성원과 관계식으로 만드는 방법에서 읽고, 여기서는 (3)과 같은 방법으로 직접 증명한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "Theorem 8.1.7, p. 164; Theorem 8.1.9 의 2, p. 165; Example 8.1.5, p. 165"
    checked: original
    note: "Theorem 8.1.9 의 2 가 아벨군의 경우의 (2)이고 증명은 적지 않는다. Theorem 8.1.7 의 뒷부분은 갈라지는 짧은 완전열에 텐서곱을 취하면 다시 갈라진다는 것으로 (6)의 (i)에 해당하며, 출처는 단면 대신 왼쪽 역을 옮긴다. Example 8.1.5 는 유한생성 아벨군 둘의 텐서곱을 직합의 조각마다 계산하며, 예시 '유한생성 아벨군의 텐서곱'과 같은 방법이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $N$, $N'$, $N''$이 $R$-가군, $X$, $Y$가 집합이라 하자. $X$는 공집합이어도 되고 무한집합이어도 된다. $R$-준동형, 동형사상, 항등함수는 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이다. 직합과 포함 $\iota_k$, 사영 $\operatorname{pr}_k$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, $R^{(X)}$와 한 점의 함수 $e_x$, 받침은 [[free-module-on-a-set|집합 위의 자유 가군]]의 것, 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 완전하다는 말은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이고, 갈라진다는 말과 단면은 [[split-exact-sequence|갈라지는 짧은 완전열]]의 것이다. 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다.

**유한 받침 함수의 가군.** 함수 $g : X \to N$에 대하여 $\operatorname{supp} g = \{x \in X : g(x) \ne 0_N\}$을 $g$의 **받침**이라 한다. 받침이 유한집합인 함수 $g : X \to N$ 전체의 집합을 $N^{(X)}$로 쓰고, $g, g' \in N^{(X)}$와 $r \in R$에 대하여 $g + g'$과 $rg$를 모든 $x \in X$에서 $(g + g')(x) = g(x) + g'(x)$, $(rg)(x) = r\,g(x)$인 함수로 정한다. $x \in X$, $y \in N$에 대하여 $x$에서의 값이 $y$이고 다른 점에서의 값이 $0_N$인 함수를 $\iota_x(y)$로 쓴다. $R$-준동형 $\psi : N \to N'$에 대하여 $g$를 $\psi \circ g$로 보내는 함수를 $\psi^{(X)} : N^{(X)} \to N'^{(X)}$로 쓴다.

다음이 성립한다.

1. (유한 받침 함수의 가군)
   - (i) $N^{(X)}$는 $R$-가군이다. $N = R$이면 집합 위의 자유 가군의 $R^{(X)}$와 같은 가군이고 $\iota_x(1) = e_x$이다. $X = \emptyset$이면 영가군이다. $n \ge 0$이고 $X = \{1, \dots, n\}$이면 $N^{(X)}$는 $N$을 $n$번 늘어놓은 직합 $N^n$이다.
   - (ii) $\iota_x : N \to N^{(X)}$는 $R$-준동형이다. $g \in N^{(X)}$이고 $S$가 $\operatorname{supp} g$를 품는 $X$의 유한 부분집합이면 $g = \sum_{x \in S} \iota_x(g(x))$이다. 거꾸로 $S$가 $X$의 유한 부분집합이고 $u : S \to N$이 함수이며 $g = \sum_{x \in S} \iota_x(u(x))$이면, 모든 $x \in S$에서 $g(x) = u(x)$이고 $\operatorname{supp} g \subseteq S$이다.
   - (iii) $\psi : N \to N'$이 $R$-준동형이면 $\psi^{(X)}$는 $R$-준동형이다. $\operatorname{Ker} \psi^{(X)}$는 모든 값이 $\operatorname{Ker} \psi$에 속하는 $g \in N^{(X)}$ 전체이고, $\operatorname{Ran} \psi^{(X)}$는 모든 값이 $\operatorname{Ran} \psi$에 속하는 $g' \in N'^{(X)}$ 전체이다. 따라서 $N' \xrightarrow{\psi} N \xrightarrow{\chi} N''$이 $N$에서 완전하면 $N'^{(X)} \xrightarrow{\psi^{(X)}} N^{(X)} \xrightarrow{\chi^{(X)}} N''^{(X)}$은 $N^{(X)}$에서 완전하다.
2. (유한 직합) $n$이 $0$ 이상인 정수이고 $M_1, \dots, M_n$이 $R$-가군의 열이라 하자. $x \otimes y$를 $k$번째 성분이 $x_k \otimes y$인 원소로 보내는 $R$-준동형
   $$
   \Bigl(\bigoplus_{k=1}^{n} M_k\Bigr) \otimes_R N \to \bigoplus_{k=1}^{n} (M_k \otimes_R N)
   $$
   이 정확히 하나 있고, 그것은 동형사상이다. 역함수는 $t$를 $\sum_{k=1}^{n} (\iota_k \otimes i_N)(t_k)$로 보낸다. $\varphi_k : M_k \to M_k'$($1 \le k \le n$)과 $\psi : N \to N'$이 $R$-준동형이고 $\varphi : \bigoplus_{k=1}^{n} M_k \to \bigoplus_{k=1}^{n} M_k'$이 성분마다 $\varphi_k$인 준동형이면, 이 동형사상들은 $\varphi \otimes \psi$를 성분마다 $\varphi_k \otimes \psi$인 준동형으로 옮긴다. 따라서 $\varphi \otimes \psi$가 단사인 것은 정확히 모든 $\varphi_k \otimes \psi$가 단사일 때이다. 직합이 오른쪽 자리에 있어도 같다.
3. (집합 위의 자유 가군) $f \otimes y$를 $x$에서의 값이 $f(x)\,y$인 함수로 보내는 $R$-준동형
   $$
   \lambda_N : R^{(X)} \otimes_R N \to N^{(X)}
   $$
   이 정확히 하나 있고, 그것은 동형사상이다. 역함수는 $g$를 $\sum_{x \in \operatorname{supp} g} e_x \otimes g(x)$로 보낸다. 따라서 $R^{(X)} \otimes_R N$의 원소 $t$마다 $t = \sum_{x \in \operatorname{supp} g} e_x \otimes g(x)$인 $g \in N^{(X)}$가 정확히 하나 있다. 또 $S$가 $X$의 유한 부분집합이고 $u : S \to N$이 함수이면, $\sum_{x \in S} e_x \otimes u(x) = 0$인 것은 정확히 모든 $x \in S$에서 $u(x) = 0$일 때이다. $\psi : N \to N'$이 $R$-준동형이면 $\lambda_{N'} \circ (i_{R^{(X)}} \otimes \psi) = \psi^{(X)} \circ \lambda_N$이다.
4. (단사와 완전열의 보존) $\psi : N' \to N$이 단사 $R$-준동형이면 $i_{R^{(X)}} \otimes \psi$도 단사이다. $N' \xrightarrow{\psi} N \xrightarrow{\chi} N''$이 $N$에서 완전하면
   $$
   \begin{aligned}
   &R^{(X)} \otimes_R N' \\
   &\quad \xrightarrow{i \otimes \psi} R^{(X)} \otimes_R N \\
   &\quad \xrightarrow{i \otimes \chi} R^{(X)} \otimes_R N''
   \end{aligned}
   $$
   도 가운데에서 완전하다. 여기서 $i = i_{R^{(X)}}$이다.
5. (자유 가군끼리) $f \otimes h$를 $(x, y)$에서의 값이 $f(x)h(y)$인 함수로 보내는 $R$-준동형 $R^{(X)} \otimes_R R^{(Y)} \to R^{(X \times Y)}$가 정확히 하나 있고, 그것은 동형사상이다. 이것은 $e_x \otimes e_y$를 $e_{(x, y)}$로 보낸다.
6. (갈라지는 짧은 완전열)
   - (i) $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$이 갈라지는 짧은 완전열이고 $s$가 단면이면
     $$
     \begin{aligned}
     0 &\to M' \otimes_R N \\
     &\xrightarrow{\varphi \otimes i_N} M \otimes_R N \\
     &\xrightarrow{\psi \otimes i_N} M'' \otimes_R N \to 0
     \end{aligned}
     $$
     은 갈라지는 짧은 완전열이고 $s \otimes i_N$은 그 단면이다.
   - (ii) $M$이 부분가군 $M_1$, $M_2$의 [[internal-direct-sum-of-submodules|내부 직합]]이고 $j_k : M_k \to M$이 포함 함수이면, $j_1 \otimes i_N$과 $j_2 \otimes i_N$은 단사이고 $M \otimes_R N$은 $\operatorname{Ran}(j_1 \otimes i_N)$과 $\operatorname{Ran}(j_2 \otimes i_N)$의 내부 직합이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, $M$, $N$, $N'$, $N''$ $R$-modules and $X$, $Y$ sets. $X$ may be empty and may be infinite. $R$-homomorphisms, isomorphisms and identity functions are those of module homomorphisms, and $\operatorname{Ker}$ and $\operatorname{Ran}$ are the kernel and image of a module homomorphism. Direct sums with the inclusions $\iota_k$ and projections $\operatorname{pr}_k$ are those of finite direct sums of modules, $R^{(X)}$, the functions $e_x$ at one point and supports are those of the free module on a set, and sums over finite sets are those of sums over a finite set with values in an abelian group. Exactness is that of exact sequences of modules, and splitting and sections are those of split short exact sequences. Tensor products are those of the tensor product of modules, and the tensor product of homomorphisms is that of the tensor product of module homomorphisms.

**The module of finitely supported functions.** For a function $g : X \to N$, the set $\operatorname{supp} g = \{x \in X : g(x) \ne 0_N\}$ is called the **support** of $g$. We write $N^{(X)}$ for the set of all functions $g : X \to N$ with finite support, and for $g, g' \in N^{(X)}$ and $r \in R$ we define $g + g'$ and $rg$ to be the functions with $(g + g')(x) = g(x) + g'(x)$ and $(rg)(x) = r\,g(x)$ for all $x \in X$. For $x \in X$ and $y \in N$ we write $\iota_x(y)$ for the function with value $y$ at $x$ and value $0_N$ at the other points. For an $R$-homomorphism $\psi : N \to N'$ we write $\psi^{(X)} : N^{(X)} \to N'^{(X)}$ for the function sending $g$ to $\psi \circ g$.

The following hold.

1. (The module of finitely supported functions)
   - (i) $N^{(X)}$ is an $R$-module. If $N = R$, it is the same module as the $R^{(X)}$ of the free module on a set, and $\iota_x(1) = e_x$. If $X = \emptyset$, it is a zero module. If $n \ge 0$ and $X = \{1, \dots, n\}$, then $N^{(X)}$ is the direct sum $N^n$ in which $N$ is repeated $n$ times.
   - (ii) $\iota_x : N \to N^{(X)}$ is an $R$-homomorphism. If $g \in N^{(X)}$ and $S$ is a finite subset of $X$ containing $\operatorname{supp} g$, then $g = \sum_{x \in S} \iota_x(g(x))$. Conversely, if $S$ is a finite subset of $X$, $u : S \to N$ is a function and $g = \sum_{x \in S} \iota_x(u(x))$, then $g(x) = u(x)$ for all $x \in S$ and $\operatorname{supp} g \subseteq S$.
   - (iii) If $\psi : N \to N'$ is an $R$-homomorphism, so is $\psi^{(X)}$. $\operatorname{Ker} \psi^{(X)}$ consists of the $g \in N^{(X)}$ all of whose values lie in $\operatorname{Ker} \psi$, and $\operatorname{Ran} \psi^{(X)}$ consists of the $g' \in N'^{(X)}$ all of whose values lie in $\operatorname{Ran} \psi$. Hence if $N' \xrightarrow{\psi} N \xrightarrow{\chi} N''$ is exact at $N$, then $N'^{(X)} \xrightarrow{\psi^{(X)}} N^{(X)} \xrightarrow{\chi^{(X)}} N''^{(X)}$ is exact at $N^{(X)}$.
2. (Finite direct sums) Let $n$ be an integer $\ge 0$ and $M_1, \dots, M_n$ a sequence of $R$-modules. There is exactly one $R$-homomorphism
   $$
   \Bigl(\bigoplus_{k=1}^{n} M_k\Bigr) \otimes_R N \to \bigoplus_{k=1}^{n} (M_k \otimes_R N)
   $$
   sending $x \otimes y$ to the element whose $k$-th component is $x_k \otimes y$, and it is an isomorphism. Its inverse sends $t$ to $\sum_{k=1}^{n} (\iota_k \otimes i_N)(t_k)$. If $\varphi_k : M_k \to M_k'$ ($1 \le k \le n$) and $\psi : N \to N'$ are $R$-homomorphisms and $\varphi : \bigoplus_{k=1}^{n} M_k \to \bigoplus_{k=1}^{n} M_k'$ is the homomorphism that is $\varphi_k$ in each component, these isomorphisms carry $\varphi \otimes \psi$ to the homomorphism that is $\varphi_k \otimes \psi$ in each component. Hence $\varphi \otimes \psi$ is injective exactly when all $\varphi_k \otimes \psi$ are injective. The same holds when the direct sum is in the right place.
3. (The free module on a set) There is exactly one $R$-homomorphism
   $$
   \lambda_N : R^{(X)} \otimes_R N \to N^{(X)}
   $$
   sending $f \otimes y$ to the function with value $f(x)\,y$ at $x$, and it is an isomorphism. Its inverse sends $g$ to $\sum_{x \in \operatorname{supp} g} e_x \otimes g(x)$. Hence for each element $t$ of $R^{(X)} \otimes_R N$ there is exactly one $g \in N^{(X)}$ with $t = \sum_{x \in \operatorname{supp} g} e_x \otimes g(x)$. Also, if $S$ is a finite subset of $X$ and $u : S \to N$ is a function, then $\sum_{x \in S} e_x \otimes u(x) = 0$ exactly when $u(x) = 0$ for all $x \in S$. If $\psi : N \to N'$ is an $R$-homomorphism, then $\lambda_{N'} \circ (i_{R^{(X)}} \otimes \psi) = \psi^{(X)} \circ \lambda_N$.
4. (Injectivity and exactness are preserved) If $\psi : N' \to N$ is an injective $R$-homomorphism, so is $i_{R^{(X)}} \otimes \psi$. If $N' \xrightarrow{\psi} N \xrightarrow{\chi} N''$ is exact at $N$, then
   $$
   \begin{aligned}
   &R^{(X)} \otimes_R N' \\
   &\quad \xrightarrow{i \otimes \psi} R^{(X)} \otimes_R N \\
   &\quad \xrightarrow{i \otimes \chi} R^{(X)} \otimes_R N''
   \end{aligned}
   $$
   is also exact in the middle. Here $i = i_{R^{(X)}}$.
5. (Two free modules) There is exactly one $R$-homomorphism $R^{(X)} \otimes_R R^{(Y)} \to R^{(X \times Y)}$ sending $f \otimes h$ to the function with value $f(x)h(y)$ at $(x, y)$, and it is an isomorphism. It sends $e_x \otimes e_y$ to $e_{(x, y)}$.
6. (Split short exact sequences)
   - (i) If $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$ is a split short exact sequence and $s$ is a section, then
     $$
     \begin{aligned}
     0 &\to M' \otimes_R N \\
     &\xrightarrow{\varphi \otimes i_N} M \otimes_R N \\
     &\xrightarrow{\psi \otimes i_N} M'' \otimes_R N \to 0
     \end{aligned}
     $$
     is a split short exact sequence and $s \otimes i_N$ is a section of it.
   - (ii) If $M$ is the internal direct sum of submodules $M_1$, $M_2$ and $j_k : M_k \to M$ are the inclusions, then $j_1 \otimes i_N$ and $j_2 \otimes i_N$ are injective and $M \otimes_R N$ is the internal direct sum of $\operatorname{Ran}(j_1 \otimes i_N)$ and $\operatorname{Ran}(j_2 \otimes i_N)$.
:::

## 직관

직합의 원소는 성분을 늘어놓은 것이고, 쌍선형사상은 덧셈을 지킵니다. 그래서 $(x_1, x_2) \otimes y$는 $x_1$ 쪽과 $x_2$ 쪽으로 나누어 따로 계산할 수 있습니다. (2)는 이 분배법칙입니다.

$R^{(X)} \otimes_R N$에서는 $X$의 점마다 $e_x$라는 이름표가 하나씩 있습니다. 원소를 $\sum e_x \otimes y_x$로 쓰면 $y_x \in N$은 이름표 $x$에 붙은 계수이고, 이름표가 유한 개만 쓰입니다. 계수를 $R$에서 $N$으로 바꾼 자유 가군이라고 보면 됩니다. 이 표현이 하나뿐이라는 것이 (3)의 내용입니다. $X = \{1, \dots, n\}$이면 $R^{(X)} = R^n$이고, $\lambda_N$은 [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (1)에서 $e_1, \dots, e_n$으로 만든 동형사상의 역함수입니다. 그러므로 (3)은 그 사실을 무한집합 $X$로 넓힌 것입니다.

이름표마다 따로 볼 수 있으므로 단사인지, 완전한지도 이름표마다 $N$ 안에서 확인하면 됩니다. 일반적인 가군과의 텐서곱은 단사를 깨뜨릴 수 있지만 자유 가군과의 텐서곱은 그렇지 않습니다.

## 증명

:::idea
유한 직합은 포함과 사영으로, 자유 가군은 한 점의 함수 $e_x$로 양쪽의 준동형을 직접 적고 서로 역임을 확인한다. (4)는 $N^{(X)}$에서 점마다 보면 분명한 사실을 $\lambda_N$으로 옮긴 것이다.
:::

:::hint
(3)의 역함수가 덧셈을 지키는지 볼 때 $g$, $g'$, $g + g'$의 받침이 서로 다를 수 있다. 세 받침을 모두 품는 유한집합 하나 위에서 더해 보라.
:::

:::hint
(1)의 (iii)에서 $g'$의 값이 모두 $\operatorname{Ran} \psi$에 속할 때 원상을 몇 개나 잡아야 하는가?
:::

:::hint
(6)에서는 $M$의 모든 원소가 $\varphi(r(x)) + s(\psi(x))$로 쓰인다는 등식을 준동형 사이의 등식으로 읽고 $N$을 텐서곱하라.
:::

:::proof
**(1)** (i) $\operatorname{supp}(rg + g') \subseteq \operatorname{supp} g \cup \operatorname{supp} g'$이므로 $N^{(X)}$는 두 연산에 닫혀 있다. 영함수가 영원이고 $-g$는 값이 $-g(x)$인 함수이며, 가군의 나머지 조건은 점마다 $N$에서 성립한다. $N = R$이면 집합, 연산, 받침의 정의가 집합 위의 자유 가군의 것과 같다. $X = \emptyset$이면 $X$에서 나가는 함수는 하나뿐이다. $X = \{1, \dots, n\}$이면 $N^{(X)}$는 $\{1, \dots, n\}$에서 $N$으로의 함수 전체이고 연산이 성분마다이므로 $N^n$과 같다.

(ii) $\iota_x(ry + y') = r\iota_x(y) + \iota_x(y')$은 점마다 확인된다. $a \in X$에서의 값을 읽는 함수 $N^{(X)} \to N$은 덧셈을 지키므로, 아벨군 값의 유한집합 위의 합의 (5)의 (i)에 의해 $\sum_{x \in S} \iota_x(u(x))$의 $a$에서의 값은 $\sum_{x \in S} \iota_x(u(x))(a)$이다. 이 값은 같은 항목의 (4)의 (iv)와 (iii)에 의해 $a \in S$이면 $u(a)$이고 $a \notin S$이면 $0$이다. 두 문장은 여기서 나온다.

(iii) $\operatorname{supp}(\psi \circ g) \subseteq \operatorname{supp} g$이고 $\psi \circ (rg + g') = r(\psi \circ g) + \psi \circ g'$이므로 $\psi^{(X)}$는 $R$-준동형이다. $\psi \circ g = 0$인 것은 정확히 모든 $x$에서 $g(x) \in \operatorname{Ker} \psi$일 때이다. $\operatorname{Ran} \psi^{(X)}$의 원소의 값은 모두 $\operatorname{Ran} \psi$에 속한다. 거꾸로 $g' \in N'^{(X)}$의 값이 모두 $\operatorname{Ran} \psi$에 속하면, $\operatorname{supp} g'$이 유한집합이므로 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해 모든 $x \in \operatorname{supp} g'$에서 $\psi(\xi(x)) = g'(x)$인 함수 $\xi : \operatorname{supp} g' \to N$이 있다. $\operatorname{supp} g'$ 밖에서 값을 $0_N$으로 하여 넓힌 함수를 $g$라 하면 $g \in N^{(X)}$이고 $\psi \circ g = g'$이다. 마지막 문장은 $\operatorname{Ran} \psi = \operatorname{Ker} \chi$를 두 서술에 넣은 것이다.

**(2)** $D = \bigoplus_{k=1}^{n} M_k$라 하자. 직합의 (5)의 (ii)를 $\operatorname{pr}_k \otimes i_N : D \otimes_R N \to M_k \otimes_R N$에 쓰면 진술의 준동형 $\theta$를 얻고, 순수 텐서에서의 값이 정해져 있으므로 가군의 텐서곱의 (4)에 의해 하나뿐이다. 직합의 (5)의 (i)을 $\iota_k \otimes i_N$에 쓰면 $t$를 $\sum_{k} (\iota_k \otimes i_N)(t_k)$로 보내는 준동형 $\theta'$을 얻는다. 직합의 (4)에 의해
$$
\begin{aligned}
&\theta'(\theta(x \otimes y)) \\
&\quad = \sum_{k=1}^{n} \iota_k(x_k) \otimes y \\
&\quad = \Bigl(\sum_{k=1}^{n} \iota_k(x_k)\Bigr) \otimes y = x \otimes y
\end{aligned}
$$
이므로 $\theta' \circ \theta$는 항등함수이다. $t = \iota_k(z \otimes y)$($z \in M_k$, $y \in N$, 이 $\iota_k$는 $M_k \otimes_R N$의 포함)이면 $\theta'(t) = \iota_k(z) \otimes y$이고, 직합의 (4)에 의해 $\theta(\iota_k(z) \otimes y)$의 $k$번째 성분은 $z \otimes y$, 나머지 성분은 $0$이므로 $\theta(\theta'(t)) = t$이다. 이런 $t$ 전체가 $\bigoplus_k (M_k \otimes_R N)$을 생성하므로 $\theta \circ \theta'$도 항등함수이다.

$\varphi \otimes \psi$를 한 뒤 $\theta$를 적용하면 $x \otimes y$는 $k$번째 성분이 $\varphi_k(x_k) \otimes \psi(y)$인 원소로 간다. $\theta$를 먼저 하고 성분마다 $\varphi_k \otimes \psi$를 적용해도 같다. $\theta$가 동형사상이므로 $\varphi \otimes \psi$가 단사인 것은 정확히 성분마다 $\varphi_k \otimes \psi$인 준동형이 단사일 때이고, 직합의 (6)에 의해 이것은 모든 $\varphi_k \otimes \psi$가 단사일 때이다. 직합이 오른쪽에 있으면 [[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 (1)의 동형사상으로 자리를 바꾸어 쓴다.

**(3)** $f \in R^{(X)}$, $y \in N$이면 $x$에서의 값이 $f(x)y$인 함수의 받침은 $\operatorname{supp} f$에 포함된다. $(f, y)$를 이 함수로 보내는 함수 $R^{(X)} \times N \to N^{(X)}$는 점마다 스칼라배가 쌍선형이므로([[bilinear-map-of-modules|가군의 쌍선형사상]]의 (6)의 (i)) 쌍선형사상이다. 가군의 텐서곱의 (4)에 의해 $\lambda_N$이 정확히 하나 있고 $\lambda_N(e_x \otimes y) = \iota_x(y)$이다.

$g \in N^{(X)}$를 $\mu(g) = \sum_{x \in \operatorname{supp} g} e_x \otimes g(x)$로 보내는 함수를 $\mu$라 하자. $S$가 $\operatorname{supp} g$를 품는 유한 부분집합이면 $x \in S - \operatorname{supp} g$에서 $e_x \otimes g(x) = 0$이므로, 아벨군 값의 유한집합 위의 합의 (7)의 (iii)에 의해 $\mu(g) = \sum_{x \in S} e_x \otimes g(x)$이다. $g, g' \in N^{(X)}$, $r \in R$에 대하여 $S = \operatorname{supp} g \cup \operatorname{supp} g'$으로 두면 $\operatorname{supp}(rg + g') \subseteq S$이므로
$$
\begin{aligned}
\mu(rg + g') &= \sum_{x \in S} e_x \otimes (rg(x) + g'(x)) \\
&= r\mu(g) + \mu(g')
\end{aligned}
$$
이다. 곧 $\mu$는 $R$-준동형이다. (1)의 (ii)에 의해 $\lambda_N(\mu(g)) = \sum_{x \in \operatorname{supp} g} \iota_x(g(x)) = g$이다. 또 집합 위의 자유 가군의 (2)에 의해
$$
\begin{aligned}
\mu(\lambda_N(f \otimes y)) &= \sum_{x \in \operatorname{supp} f} e_x \otimes f(x)y \\
&= \Bigl(\sum_{x \in \operatorname{supp} f} f(x)e_x\Bigr) \otimes y \\
&= f \otimes y
\end{aligned}
$$
이다. 따라서 $\lambda_N$은 동형사상이고 $\mu$가 역함수이다. $\mu$가 전단사라는 것이 $g$가 정확히 하나 있다는 문장이다. $\lambda_N\bigl(\sum_{x \in S} e_x \otimes u(x)\bigr) = \sum_{x \in S} \iota_x(u(x))$이므로 (1)의 (ii)에 의해 이것이 $0$인 것은 정확히 모든 $u(x)$가 $0$일 때이다. 마지막 등식은 $f \otimes y$에서 양쪽의 값이 모두 $x$를 $f(x)\psi(y)$로 보내는 함수이므로 성립한다.

**(4)** (3)의 마지막 등식에서 $i_{R^{(X)}} \otimes \psi = \lambda_N^{-1} \circ \psi^{(X)} \circ \lambda_{N'}$이고 $i_{R^{(X)}} \otimes \chi = \lambda_{N''}^{-1} \circ \chi^{(X)} \circ \lambda_N$이다. 따라서 둘째 문장은 (1)의 (iii)과 완전열의 (5)에서 나온다. $\psi$가 단사이면 (1)의 (iii)에 의해 $\operatorname{Ker} \psi^{(X)}$는 영함수만으로 이루어지므로 $\psi^{(X)}$가 단사이고, $i_{R^{(X)}} \otimes \psi$도 단사이다.

**(5)** $f \in R^{(X)}$, $h \in R^{(Y)}$이면 $(x, y)$에서의 값이 $f(x)h(y)$인 함수의 받침은 유한집합 $\operatorname{supp} f \times \operatorname{supp} h$에 포함된다. $(f, h)$를 이 함수로 보내는 함수는 쌍선형사상이므로 진술의 준동형 $\rho$가 정확히 하나 있고, $\rho(e_x \otimes e_y) = e_{(x, y)}$이다. 집합 위의 자유 가군의 (4)에 의해 $e_{(x, y)}$를 $e_x \otimes e_y$로 보내는 $R$-준동형 $\rho' : R^{(X \times Y)} \to R^{(X)} \otimes_R R^{(Y)}$가 있다. 집합 위의 자유 가군의 (2)에 의해 $e_{(x, y)}$ 전체는 $R^{(X \times Y)}$를 생성하고, 가군의 텐서곱의 (6)에 의해 $e_x \otimes e_y$ 전체는 $R^{(X)} \otimes_R R^{(Y)}$를 생성한다. 두 합성은 이 생성원들을 그대로 두므로 가군의 텐서곱의 (1)의 (iv)에 의해 항등함수이다.

**(6)** (i) 갈라지는 짧은 완전열의 (2)의 (i)에 의해 모든 $x \in M$에서 $x = \varphi(r(x)) + s(\psi(x))$이고 $r \circ \varphi = i_{M'}$인 $R$-준동형 $r : M \to M'$이 있다. 준동형의 텐서곱의 (2)와 (3)에 의해
$$
\begin{aligned}
i_{M \otimes_R N} &= (\varphi \otimes i_N) \circ (r \otimes i_N) \\
&\quad + (s \otimes i_N) \circ (\psi \otimes i_N)
\end{aligned}
$$
이다. 같은 항목의 (5)의 (i)에 의해 $\varphi \otimes i_N$은 단사이고, (2)에 의해 $(\psi \otimes i_N) \circ (s \otimes i_N) = i_{M'' \otimes_R N}$이므로 $\psi \otimes i_N$은 [[injective-surjective-bijective|전사]]이다. (2)와 (3)에 의해 $(\psi \otimes i_N) \circ (\varphi \otimes i_N) = (\psi \circ \varphi) \otimes i_N$은 영 준동형이다. $(\psi \otimes i_N)(t) = 0$이면 위의 등식에서 $t = (\varphi \otimes i_N)((r \otimes i_N)(t))$이다. 따라서 짧은 완전열이고 $s \otimes i_N$은 단면이다.

(ii) 내부 직합의 (2)에 의해 $x \in M$을 그 $M_2$-성분으로 보내는 $R$-준동형 $p : M \to M_2$는 전사이고, 그 핵은 $M_1$이다. $p \circ j_2 = i_{M_2}$이므로 $0 \to M_1 \xrightarrow{j_1} M \xrightarrow{p} M_2 \to 0$은 단면이 $j_2$인 갈라지는 짧은 완전열이다. (i)에 의해 이것에 $N$을 텐서곱한 짧은 완전열은 단면 $j_2 \otimes i_N$을 갖는다. 갈라지는 짧은 완전열의 (2)의 (iii)에 의해 $M \otimes_R N$은 $\operatorname{Ran}(j_1 \otimes i_N)$과 $\operatorname{Ran}(j_2 \otimes i_N)$의 내부 직합이다. $j_1 \otimes i_N$은 (i)에서, $j_2 \otimes i_N$은 $(p \otimes i_N) \circ (j_2 \otimes i_N) = i_{M_2 \otimes_R N}$에서 단사이다.
:::

## 예시와 반례

:::example[계수가 $N$에 있는 다항식]
$X = \mathbb{Z}_{\ge 0}$이라 하면 $N^{(X)}$의 원소는 유한 개의 자리에서만 $0$이 아닌 열 $y_0, y_1, y_2, \dots$입니다. $N$의 원소를 계수로 하는 다항식 $y_0 + y_1T + y_2T^2 + \cdots$의 계수로 읽을 수 있습니다. (3)은 $R^{(X)} \otimes_R N \cong N^{(X)}$이라고 하므로, $R$ 계수의 다항식과 $N$의 텐서곱은 $N$ 계수의 다항식입니다.
:::

:::example[유한생성 아벨군의 텐서곱]
(2)와 [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (1)로 직합을 하나씩 나누어 계산합니다. $M = \mathbb{Z} \oplus \mathbb{Z}_4$, $N = \mathbb{Z} \oplus \mathbb{Z}_6$이면 $M \otimes_{\mathbb{Z}} N$은 네 조각 $\mathbb{Z} \otimes \mathbb{Z}$, $\mathbb{Z} \otimes \mathbb{Z}_6$, $\mathbb{Z}_4 \otimes \mathbb{Z}$, $\mathbb{Z}_4 \otimes \mathbb{Z}_6$의 직합이고, 차례로 $\mathbb{Z}$, $\mathbb{Z}_6$, $\mathbb{Z}_4$, $\mathbb{Z}_2$와 동형입니다. 마지막 조각은 $\gcd(4, 6) = 2$에서 나옵니다.
:::

:::counterexample[받침이 유한하다는 조건을 빼면]
$R = \mathbb{Z}$, $N = \mathbb{Q}$, $X = \{1, 2, 3, \dots\}$이라 하고, 받침의 조건이 없는 함수 전체의 가군 $\mathbb{Z}^X$와 $\mathbb{Q}^X$를 생각합시다. $f \otimes q$를 $x$에서의 값이 $f(x)q$인 함수로 보내는 준동형 $\mathbb{Z}^X \otimes_{\mathbb{Z}} \mathbb{Q} \to \mathbb{Q}^X$는 있지만 전사가 아닙니다. 상의 원소는 $f_1(x)q_1 + \cdots + f_n(x)q_n$ 꼴이고, $q_1, \dots, q_n$의 분모의 곱 $d$를 곱하면 모든 값이 정수가 됩니다. $x$에서의 값이 $\frac{1}{x}$인 함수에는 그런 $d$가 없습니다.
:::

## 확인 질문

:::check[$R^{(X)} \otimes_R N$에서 $e_x \otimes y = e_x \otimes y'$이면 $y = y'$인가?]
그렇습니다. $e_x \otimes (y - y') = 0$이므로 (3)에서 $S = \{x\}$로 두면 $y - y' = 0$입니다. 일반적인 가군 $M$의 원소 $m$에서는 $m \otimes y = m \otimes y'$이어도 $y \ne y'$일 수 있습니다. $\mathbb{Z}_2 \otimes_{\mathbb{Z}} \mathbb{Z}$에서 $[1] \otimes 0 = [1] \otimes 2$가 그런 예입니다.
:::

:::check[(1)의 (iii)에서 원상을 잡을 때 $X$가 무한집합이어도 되는 까닭은 무엇인가?]
$g'$의 받침이 유한집합이기 때문입니다. 원상은 받침의 점 유한 개에서만 잡으면 되고, 나머지 점에서는 값을 $0$으로 정합니다. 받침의 조건이 없는 함수라면 무한히 많은 점에서 원상을 잡아야 하므로 이 증명을 쓸 수 없습니다.
:::
