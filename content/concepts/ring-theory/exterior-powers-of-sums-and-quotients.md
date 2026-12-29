---
title: 직합과 몫의 외거듭제곱
title_en: Exterior Powers of Direct Sums and Quotients
aliases: [직합의 외거듭제곱, 몫의 외거듭제곱, 외거듭제곱의 완전열, 순환 가군의 직합의 외거듭제곱, exterior power of a direct sum, exterior power of a quotient]
kind: theorem
field: ring-theory
msc: ["15A75", "13C05"]
level: undergrad
summary: "완전열 K → G → M → 0 이 있으면 M의 외거듭제곱은 G의 외거듭제곱을 K의 원소가 들어간 것으로 나눈 몫이다. 두 가군의 직합의 k번째 외거듭제곱은 두 외거듭제곱의 텐서곱을 차수의 합이 k인 것마다 모은 직합이고, 역사상에는 자리를 고른 수만큼의 부호가 붙는다. 이것으로 유한 표시와 유한생성 사영이 외거듭제곱에 물려지는 것을 보이고, 순환 가군의 직합과 분수가군의 외거듭제곱을 구한다."
requires: [number-of-subsets-of-given-size, wedge-product, ideal, maximal-and-prime-ideals, integers-modulo-n, ring-of-fractions, module, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, generated-submodule, sum-and-intersection-of-submodules, polynomial-ring-in-several-variables, bilinear-map-of-modules, direct-sum-of-modules, exact-sequence-of-modules, module-of-fractions, finitely-presented-module, finitely-generated-projective-module, tensor-product-of-modules, tensor-product-with-a-quotient-ring, tensor-product-and-fractions, exterior-power-of-a-module, exterior-algebra]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Lemma 00DO, algebra.tex:2240–2268"
    checked: original
    note: "출처는 완전열 M₂ → M₁ → M → 0 에서 외거듭제곱의 완전열을 적고 증명을 생략한다('Omitted.'). 첫 사상이 단사라고 가정하지 않는다. (1)이 그것이다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 4절, 명제 4.9 와 이어지는 Remark, p.194–195; 그 뒤의 Example, p.195–196; 10장 1절, 명제 1.2 의 (1)과 그 증명, p.537–538"
    checked: original
    note: "p.195 는 K → G → M → 0 이 완전할 때의 완전열을 원상으로 역사상을 정해 증명하고, 확인의 일부를 독자에게 맡긴다. 이 항목은 텐서 거듭제곱의 핵에서 끌어낸다. 유한 표시 가군의 외거듭제곱이 유한 표시라는 것은 p.194 의 명제 4.9 이다. 직합의 동형은 p.538 에 보편 성질을 살펴보면 나온다고 적혀 있고, 이 항목은 두 방향의 준동형을 부호까지 적어 확인한다. 유한생성 사영 가군의 외거듭제곱이 유한생성 사영이라는 것은 p.537 의 명제 1.2 의 (1)이다. Example 은 두 변수 다항식환에서 두 변수가 생성한 아이디얼의 두 번째 외거듭제곱이 0 이 아니라 그 아이디얼로 나눈 몫과 동형임을 (1)의 꼴의 제시로 계산한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $N$, $P$, $G$, $K$가 $R$-가군이라 하자. $R$-준동형과 동형사상은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, $R/I$는 [[quotient-module|몫가군]]이고 완전하다는 말은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. 직합과 포함 $\iota_i$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것, 텐서곱과 부분집합이 생성한 부분가군은 [[tensor-product-of-modules|가군의 텐서곱]]의 것이다. $\bigwedge^k M$, $x_1 \wedge \cdots \wedge x_k$, 번호로 고른 원소 $x_I$, $\bigwedge^k \varphi$와 부호를 $R$의 원소로 읽는 약속은 [[exterior-power-of-a-module|교대 사상과 외거듭제곱]]의 것이고, $\omega \in \bigwedge^k M$과 $\eta \in \bigwedge^l M$의 $\omega \wedge \eta \in \bigwedge^{k+l} M$은 [[exterior-algebra|외대수]]의 것이다. 아래에서 $k$, $n$은 $0$ 이상인 정수이다.

**자리를 고른 부호.** $J \subseteq \{1, \dots, k\}$이면 $J^c = \{1, \dots, k\} - J$로 쓴다. $\operatorname{inv}(J, J^c)$는 [[wedge-product|쐐기곱]]의 역전의 수, 곧 $p \in J$, $q \in J^c$이고 $p > q$인 $(p, q)$의 개수이다. $(-1)^{\operatorname{inv}(J, J^c)}$는 $R$의 원소 $1$이나 $-1$로 읽는다.

다음이 성립한다.

1. (몫) $K \xrightarrow{u} G \xrightarrow{\varphi} M \to 0$이 완전하고 $k \ge 1$이라 하자. $u$는 단사가 아니어도 된다. 모든 $z \in K$, $\omega \in \bigwedge^{k-1} G$에서 $z \otimes \omega$를 $u(z) \wedge \omega$로 보내는 $R$-준동형 $u_k : K \otimes_R \bigwedge^{k-1} G \to \bigwedge^k G$가 정확히 하나 있고
   $$
   \begin{aligned}
   &K \otimes_R \textstyle\bigwedge^{k-1} G \\
   &\quad \xrightarrow{u_k} \textstyle\bigwedge^k G \\
   &\quad \xrightarrow{\bigwedge^k \varphi} \textstyle\bigwedge^k M \to 0
   \end{aligned}
   $$
   은 완전하다. 특히 $z_1, \dots, z_m$이 $K$를, $x_1, \dots, x_n$이 $G$를 생성하면, $\operatorname{Ker} \bigwedge^k \varphi$는 $1 \le j \le m$과 $I \in \mathscr{P}_{k-1}(\{1, \dots, n\})$에 대한 $u(z_j) \wedge x_I$ 전체가 생성한다. $\mathscr{P}_{k-1}$은 [[number-of-subsets-of-given-size|원소가 k − 1개인 부분집합]] 전체이다.
2. (직합) $j : M \to M \oplus N$과 $j' : N \to M \oplus N$이 $j(x) = (x, 0)$, $j'(y) = (0, y)$인 준동형이라 하자. $D_k$를 $i$번째 인자가 $\bigwedge^{i-1} M \otimes_R \bigwedge^{k-i+1} N$인 길이 $k + 1$인 열의 직합, 곧
   $$
   D_k = \bigoplus_{i=0}^{k} \textstyle\bigwedge^i M \otimes_R \bigwedge^{k-i} N
   $$
   이라 하고, $\bigwedge^i M \otimes_R \bigwedge^{k-i} N$에 있는 성분을 $(i, k-i)$ 성분이라 하자.
   - (i) 모든 $0 \le i \le k$와 $\omega \in \bigwedge^i M$, $\eta \in \bigwedge^{k-i} N$에서, $(i, k-i)$ 성분이 $\omega \otimes \eta$이고 나머지 성분이 $0$인 원소를 $\bigwedge^i j\,(\omega) \wedge \bigwedge^{k-i} j'\,(\eta)$로 보내는 $R$-준동형 $\Phi_k : D_k \to \bigwedge^k(M \oplus N)$이 정확히 하나 있고, 그것은 동형사상이다.
   - (ii) (역사상) $x \in M^k$, $y \in N^k$이면 $\Phi_k^{-1}\bigl((x_1, y_1) \wedge \cdots \wedge (x_k, y_k)\bigr)$의 $(i, k-i)$ 성분은
     $$
     \begin{aligned}
     &\sum_{J \in \mathscr{P}_i(\{1, \dots, k\})} (-1)^{\operatorname{inv}(J, J^c)} \\
     &\qquad\qquad \cdot x_J \otimes y_{J^c}
     \end{aligned}
     $$
     이다.
   - (iii) $k \ge 1$이고 $\bigwedge^l N$이 $l \ge 2$인 모든 $l$에서 영가군이라 하자. $N$이 [[generated-submodule|순환 가군]]이면 그렇다. 이때 $(\omega, \omega' \otimes y)$를 $\bigwedge^k j\,(\omega) + \bigwedge^{k-1} j\,(\omega') \wedge j'(y)$로 보내는 동형사상
     $$
     \begin{aligned}
     &\textstyle\bigwedge^k M \oplus \bigl(\bigwedge^{k-1} M \otimes_R N\bigr) \\
     &\quad \to \textstyle\bigwedge^k(M \oplus N)
     \end{aligned}
     $$
     이 정확히 하나 있다. 특히 $\bigwedge^k(M \oplus R) \cong \bigwedge^k M \oplus \bigwedge^{k-1} M$이다.
3. (유한생성 사영) $P$가 [[finitely-generated-projective-module|유한생성 사영 가군]]이면 $\bigwedge^k P$도 유한생성 사영 가군이다.
4. (유한 표시) $M$이 [[finitely-presented-module|유한 표시]]이면 $\bigwedge^k M$도 유한 표시이다.
5. (순환 가군의 직합) $n \ge 1$이고 $I_1, \dots, I_n$이 $R$의 [[ideal|아이디얼]]이라 하자. $I_i = R$여도 된다. $G = \bigoplus_{i=1}^{n} R/I_i$에서 $g_i = \iota_i(1 + I_i)$라 하면, $g_1 \wedge \cdots \wedge g_n$을 $1 + (I_1 + \cdots + I_n)$으로 보내는 $R$-준동형
   $$
   \textstyle\bigwedge^n G \to R/(I_1 + \cdots + I_n)
   $$
   이 정확히 하나 있고, 그것은 동형사상이다. $k > n$이면 $\bigwedge^k G$는 영가군이다. 특히 $I$, $J$가 $R$의 아이디얼이면
   $$
   \textstyle\bigwedge^2(R/I \oplus R/J) \cong R/(I + J)
   $$
   이고, 이것이 영가군인 것은 정확히 $I + J = R$일 때이다. $a$, $b$가 자연수이고 $d = \gcd(a, b)$이면 $\mathbb{Z}$-가군으로서 $\bigwedge^2(\mathbb{Z}_a \oplus \mathbb{Z}_b) \cong \mathbb{Z}_d$이다. $\mathbb{Z}_a$는 [[integers-modulo-n|법 a의 정수]]이다.
6. (분수가군) $S$가 $0 \notin S$인 $R$의 [[ring-of-fractions|곱셈에 닫힌 집합]]이면, 모든 $x \in M^k$, $s \in S$에서 $\frac{x_1 \wedge \cdots \wedge x_k}{s}$를 $\frac{1}{s}\bigl(\frac{x_1}{1} \wedge \cdots \wedge \frac{x_k}{1}\bigr)$로 보내는 $S^{-1}R$-준동형
   $$
   S^{-1} \textstyle\bigwedge^k_R M \to \bigwedge^k_{S^{-1}R}(S^{-1}M)
   $$
   이 정확히 하나 있고, 그것은 $S^{-1}R$-가군의 동형사상이다. $S^{-1}M$은 [[module-of-fractions|분수가군]]이다. 특히 $\mathfrak{p}$가 $R$의 [[maximal-and-prime-ideals|소 아이디얼]]이면 $(\bigwedge^k_R M)_{\mathfrak{p}} \cong \bigwedge^k_{R_{\mathfrak{p}}}(M_{\mathfrak{p}})$이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $N$, $P$, $G$, $K$ be $R$-modules. $R$-homomorphisms and isomorphisms are those of module homomorphisms, $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the kernel and image of a module homomorphism, $R/I$ is a quotient module, and exactness is that of exact sequences of modules. Direct sums and the inclusions $\iota_i$ are those of finite direct sums of modules, and tensor products and the submodule generated by a subset are those of the tensor product of modules. $\bigwedge^k M$, $x_1 \wedge \cdots \wedge x_k$, the elements $x_I$ selected by indices, $\bigwedge^k \varphi$, and the convention for reading signs as elements of $R$ are those of alternating maps and exterior powers, and $\omega \wedge \eta \in \bigwedge^{k+l} M$ for $\omega \in \bigwedge^k M$ and $\eta \in \bigwedge^l M$ is that of the exterior algebra. Below, $k$ and $n$ are integers with value at least $0$.

**The sign of a selection of places.** For $J \subseteq \{1, \dots, k\}$ we write $J^c = \{1, \dots, k\} - J$. The number $\operatorname{inv}(J, J^c)$ is the number of inversions of the item on the wedge product, that is, the number of $(p, q)$ with $p \in J$, $q \in J^c$, and $p > q$. We read $(-1)^{\operatorname{inv}(J, J^c)}$ as the element $1$ or $-1$ of $R$.

The following hold.

1. (Quotients) Let $K \xrightarrow{u} G \xrightarrow{\varphi} M \to 0$ be exact and let $k \ge 1$. The map $u$ need not be injective. There is exactly one $R$-homomorphism $u_k : K \otimes_R \bigwedge^{k-1} G \to \bigwedge^k G$ sending $z \otimes \omega$ to $u(z) \wedge \omega$ for all $z \in K$, $\omega \in \bigwedge^{k-1} G$, and
   $$
   \begin{aligned}
   &K \otimes_R \textstyle\bigwedge^{k-1} G \\
   &\quad \xrightarrow{u_k} \textstyle\bigwedge^k G \\
   &\quad \xrightarrow{\bigwedge^k \varphi} \textstyle\bigwedge^k M \to 0
   \end{aligned}
   $$
   is exact. In particular, if $z_1, \dots, z_m$ generate $K$ and $x_1, \dots, x_n$ generate $G$, then $\operatorname{Ker} \bigwedge^k \varphi$ is generated by all $u(z_j) \wedge x_I$ for $1 \le j \le m$ and $I \in \mathscr{P}_{k-1}(\{1, \dots, n\})$. Here $\mathscr{P}_{k-1}$ is the set of all subsets with $k - 1$ elements.
2. (Direct sums) Let $j : M \to M \oplus N$ and $j' : N \to M \oplus N$ be the homomorphisms with $j(x) = (x, 0)$ and $j'(y) = (0, y)$. Let $D_k$ be the direct sum of the sequence of length $k + 1$ whose $i$th term is $\bigwedge^{i-1} M \otimes_R \bigwedge^{k-i+1} N$, that is,
   $$
   D_k = \bigoplus_{i=0}^{k} \textstyle\bigwedge^i M \otimes_R \bigwedge^{k-i} N,
   $$
   and call the component in $\bigwedge^i M \otimes_R \bigwedge^{k-i} N$ the $(i, k-i)$ component.
   - (i) There is exactly one $R$-homomorphism $\Phi_k : D_k \to \bigwedge^k(M \oplus N)$ which, for all $0 \le i \le k$ and $\omega \in \bigwedge^i M$, $\eta \in \bigwedge^{k-i} N$, sends the element with $(i, k-i)$ component $\omega \otimes \eta$ and other components $0$ to $\bigwedge^i j\,(\omega) \wedge \bigwedge^{k-i} j'\,(\eta)$, and it is an isomorphism.
   - (ii) (The inverse) If $x \in M^k$ and $y \in N^k$, the $(i, k-i)$ component of $\Phi_k^{-1}\bigl((x_1, y_1) \wedge \cdots \wedge (x_k, y_k)\bigr)$ is
     $$
     \begin{aligned}
     &\sum_{J \in \mathscr{P}_i(\{1, \dots, k\})} (-1)^{\operatorname{inv}(J, J^c)} \\
     &\qquad\qquad \cdot x_J \otimes y_{J^c}.
     \end{aligned}
     $$
   - (iii) Let $k \ge 1$ and let $\bigwedge^l N$ be the zero module for all $l \ge 2$. This holds if $N$ is cyclic. Then there is exactly one isomorphism
     $$
     \begin{aligned}
     &\textstyle\bigwedge^k M \oplus \bigl(\bigwedge^{k-1} M \otimes_R N\bigr) \\
     &\quad \to \textstyle\bigwedge^k(M \oplus N)
     \end{aligned}
     $$
     sending $(\omega, \omega' \otimes y)$ to $\bigwedge^k j\,(\omega) + \bigwedge^{k-1} j\,(\omega') \wedge j'(y)$. In particular, $\bigwedge^k(M \oplus R) \cong \bigwedge^k M \oplus \bigwedge^{k-1} M$.
3. (Finitely generated projective modules) If $P$ is a finitely generated projective module, so is $\bigwedge^k P$.
4. (Finite presentation) If $M$ is finitely presented, so is $\bigwedge^k M$.
5. (Direct sums of cyclic modules) Let $n \ge 1$ and let $I_1, \dots, I_n$ be ideals of $R$. We allow $I_i = R$. In $G = \bigoplus_{i=1}^{n} R/I_i$ let $g_i = \iota_i(1 + I_i)$. There is exactly one $R$-homomorphism
   $$
   \textstyle\bigwedge^n G \to R/(I_1 + \cdots + I_n)
   $$
   sending $g_1 \wedge \cdots \wedge g_n$ to $1 + (I_1 + \cdots + I_n)$, and it is an isomorphism. If $k > n$, then $\bigwedge^k G$ is the zero module. In particular, if $I$, $J$ are ideals of $R$, then
   $$
   \textstyle\bigwedge^2(R/I \oplus R/J) \cong R/(I + J),
   $$
   and this is the zero module if and only if $I + J = R$. If $a$, $b$ are natural numbers and $d = \gcd(a, b)$, then $\bigwedge^2(\mathbb{Z}_a \oplus \mathbb{Z}_b) \cong \mathbb{Z}_d$ as $\mathbb{Z}$-modules. $\mathbb{Z}_a$ is the integers modulo $a$.
6. (Modules of fractions) If $S$ is a multiplicatively closed subset of $R$ with $0 \notin S$, there is exactly one $S^{-1}R$-homomorphism
   $$
   S^{-1} \textstyle\bigwedge^k_R M \to \bigwedge^k_{S^{-1}R}(S^{-1}M)
   $$
   sending $\frac{x_1 \wedge \cdots \wedge x_k}{s}$ to $\frac{1}{s}\bigl(\frac{x_1}{1} \wedge \cdots \wedge \frac{x_k}{1}\bigr)$ for all $x \in M^k$, $s \in S$, and it is an isomorphism of $S^{-1}R$-modules. $S^{-1}M$ is the module of fractions. In particular, if $\mathfrak{p}$ is a prime ideal of $R$, then $(\bigwedge^k_R M)_{\mathfrak{p}} \cong \bigwedge^k_{R_{\mathfrak{p}}}(M_{\mathfrak{p}})$.
:::

## 직관

$M$을 생성원과 관계식으로 알고 있으면 $\bigwedge^k M$도 생성원과 관계식으로 알 수 있습니다. 생성원은 $x_I$들이고, 관계식은 $M$의 관계식 하나마다 생성원 $k - 1$개를 곱해 얻는 것들입니다. (1)은 그것으로 충분하다는 말입니다. 관계식을 $u : K \to G$로 줄 때 $u$가 단사일 필요가 없으므로, 관계식이 서로 겹쳐 있어도 그대로 쓸 수 있습니다.

직합의 공식은 $(x_1 + y_1) \wedge \cdots \wedge (x_k + y_k)$를 펼치는 계산입니다($x_p \in M$, $y_p \in N$으로 봅니다). 괄호마다 $x$나 $y$를 고르므로 $x$를 고른 자리의 집합 $J$마다 항이 하나씩 나옵니다. $x$들을 앞으로 모으려면 $J$의 자리마다 그 앞에 있던 $y$의 개수만큼 자리를 바꾸어야 하고, 그 횟수의 합이 $\operatorname{inv}(J, J^c)$입니다. 이항정리와 닮았지만, 고른 자리가 다르면 다른 원소들의 곱이므로 항들이 묶여 이항계수가 나오지는 않습니다.

$k = 2$이면
$$
\begin{aligned}
&(x_1, y_1) \wedge (x_2, y_2) \\
&\quad \to \bigl( y_1 \wedge y_2,\ \ x_1 \otimes y_2 - x_2 \otimes y_1,\ \ x_1 \wedge x_2 \bigr)
\end{aligned}
$$
입니다. 가운데 성분은 $2 \times 2$ 행렬식의 꼴입니다. $M = R/I$, $N = R/J$이면 양 끝이 사라지고 가운데의 $R/I \otimes_R R/J \cong R/(I + J)$만 남습니다. 그래서 (5)의 답에 두 아이디얼의 합이 나옵니다.

## 증명

:::idea
(1)은 외대수의 (5)에서 구한 핵을 완전열로 적은 것이다. (2)에서는 펼친 식으로 반대 방향의 교대 사상을 정하고, 서로 역임을 확인한다. (3)–(5)는 (2)를 순환 가군 하나씩 더하는 귀납에 쓴다.
:::

:::hint
(2)에서 $(x_q, y_q) = (x_{q+1}, y_{q+1})$일 때, $q$와 $q + 1$ 가운데 하나만 품는 $J$를 $q$와 $q + 1$을 맞바꾼 집합과 짝지어 보라. 두 항의 부호는 어떻게 다른가?
:::

:::hint
(3)에서 먼저 $P = R^n$인 경우를 $n$에 대한 귀납으로 보인다. 일반적인 $P$에서는 $\rho \circ s = i_P$에 $\bigwedge^k$를 쓴다.
:::

:::proof
**(1)** $(z, \omega)$를 $u(z) \wedge \omega$로 보내는 함수는 [[bilinear-map-of-modules|쌍선형사상]]이므로 가군의 텐서곱의 (4)에 의해 $u_k$가 정확히 하나 있다. $\operatorname{Ran} u = \operatorname{Ker} \varphi$이므로 $\operatorname{Ran} u_k$는 $w_1 \in \operatorname{Ker} \varphi$, $w_2, \dots, w_k \in G$인 $w_1 \wedge w_2 \wedge \cdots \wedge w_k$ 전체가 생성한 부분가군이다. $\varphi$는 전사이므로 외대수의 (5)의 (ii)에 의해 이것은 $\operatorname{Ker} \bigwedge^k \varphi$와 같고 $\bigwedge^k \varphi$는 전사이다. 교대 사상과 외거듭제곱의 (3)의 (ii)에 의해 $x_I$ 전체가 $\bigwedge^{k-1} G$를 생성하므로, 가군의 텐서곱의 (6)과 (1)의 (iii)에 의해 $u(z_j) \wedge x_I$ 전체가 $\operatorname{Ran} u_k$를 생성한다.

**(2)** (i), (ii) $(\omega, \eta)$를 $\bigwedge^i j\,(\omega) \wedge \bigwedge^{k-i} j'\,(\eta)$로 보내는 함수는 쌍선형사상이므로, 가군의 텐서곱의 (4)와 [[direct-sum-of-modules|가군의 유한 직합]]의 (5)의 (i)에 의해 $\Phi_k$가 정확히 하나 있다.

반대 방향의 준동형을 만든다. $0 \le i \le k$라 하고, $z_p = (x_p, y_p)$인 $z \in (M \oplus N)^k$를 (ii)의 합으로 보내는 함수를 $\gamma_i : (M \oplus N)^k \to \bigwedge^i M \otimes_R \bigwedge^{k-i} N$이라 하자. 자리 $p$와 $J$를 고정하면 $x_J$와 $y_{J^c}$ 가운데 정확히 하나에만 $z_p$의 성분이 들어가고, 그것은 $z_p$의 $R$-준동형인 함수이다. 따라서 $\gamma_i$는 $k$자리 선형사상이다.

$\gamma_i$가 교대 사상임을 보인다. 교대 사상과 외거듭제곱의 (1)의 (i)에 의해 $1 \le q \le k - 1$이고 $z_q = z_{q+1}$일 때 값이 $0$임을 보이면 된다. $J$가 $q$와 $q + 1$을 모두 품으면 $x_J$에 이웃한 같은 두 항이 있으므로 $x_J = 0$이고, 둘 다 품지 않으면 같은 까닭으로 $y_{J^c} = 0$이다. 하나만 품는 $J$에 대하여, $q$와 $q + 1$을 맞바꾸어 얻는 집합을 $J'$이라 하자. $J \ne J'$이고 $J'$에서 다시 맞바꾸면 $J$이므로 이런 $J$들은 둘씩 짝지어진다. $q$와 $q + 1$은 이웃한 수이므로 크기순으로 늘어놓은 $J$와 $J'$은 $q$, $q + 1$이 있는 자리만 다르고, $J^c$와 $J'^c$도 그렇다. $x_q = x_{q+1}$, $y_q = y_{q+1}$이므로 $x_J = x_{J'}$, $y_{J^c} = y_{J'^c}$이다. $J$가 $q + 1$을 품는 쪽이라 하자. $q$, $q + 1$을 맞바꾸는 것은 $(q + 1, q)$를 뺀 나머지 역전의 쌍 사이의 일대일대응을 주고, $(q + 1, q)$는 $J$에서는 역전이지만 $J'$에서 대응하는 $(q, q + 1)$은 역전이 아니다. 따라서 $\operatorname{inv}(J, J^c) = \operatorname{inv}(J', J'^c) + 1$이고 두 항은 상쇄된다.

그러므로 교대 사상과 외거듭제곱의 (2)의 (ii)가 $z_1 \wedge \cdots \wedge z_k$를 $(i, k-i)$ 성분이 $\gamma_i(z)$인 원소로 보내는 $R$-준동형 $\Psi : \bigwedge^k(M \oplus N) \to D_k$를 준다(직합의 (5)의 (ii)로 $i$마다의 준동형을 모은다).

$\Phi_k \circ \Psi$가 항등함수임을 보인다. $z_p = j(x_p) + j'(y_p)$이므로 $z_1 \wedge \cdots \wedge z_k$를 펼치면, $J \subseteq \{1, \dots, k\}$마다 $p$번째 항이 $p \in J$이면 $j(x_p)$, $p \notin J$이면 $j'(y_p)$인 원소 $w_J$를 모두 더한 것이다. $J$의 원소를 작은 것부터 차례로, 그 앞에 있는 $J^c$의 항들과 이웃끼리 맞바꾸며 앞으로 옮긴다. $p \in J$를 옮길 때 지나는 항은 $q \in J^c$, $q < p$인 것들이므로 맞바꿈은 모두 $\operatorname{inv}(J, J^c)$번이다. 옮긴 뒤에는 $J$의 항들과 $J^c$의 항들이 각각 크기순으로 늘어서므로 $i = |J|$라 하면
$$
\begin{aligned}
w_J &= (-1)^{\operatorname{inv}(J, J^c)} \\
&\quad \cdot \textstyle\bigwedge^i j\,(x_J) \wedge \bigwedge^{k-i} j'\,(y_{J^c})
\end{aligned}
$$
이다. 이것을 모든 $J$에 걸쳐 더한 것이 $\Phi_k(\Psi(z_1 \wedge \cdots \wedge z_k))$이다.

$\Psi \circ \Phi_k$가 항등함수임을 보인다. $(i, k-i)$ 성분이 $(x_1 \wedge \cdots \wedge x_i) \otimes (y_1 \wedge \cdots \wedge y_{k-i})$이고 나머지 성분이 $0$인 원소에서 확인하면 된다. $\Phi_k$는 이것을 $z_1 \wedge \cdots \wedge z_k$로 보낸다. 여기서 $p \le i$이면 $z_p = (x_p, 0)$, $p > i$이면 $z_p = (0, y_{p-i})$이다. $\Psi$의 값에서 $J$에 해당하는 항은 $J$가 $p > i$인 $p$를 품거나 $J^c$가 $p \le i$인 $p$를 품으면 $0$이다. 남는 것은 $J = \{1, \dots, i\}$뿐이고, 이때 $\operatorname{inv}(J, J^c) = 0$이므로 처음의 원소가 나온다. 따라서 $\Phi_k$는 동형사상이고 $\Phi_k^{-1} = \Psi$이다.

(iii) $N$이 순환 가군이면 교대 사상과 외거듭제곱의 (3)의 (ii)에 의해 $l \ge 2$인 $\bigwedge^l N$은 영가군이다. 가정에 의해 $i \le k - 2$이면 $\bigwedge^i M \otimes_R \bigwedge^{k-i} N$은 영가군이다. 직합의 (9)의 (iii)으로 영가군을 빼고 (10)으로 순서를 바꾸면 $D_k$에는 $i = k$인 $\bigwedge^k M \otimes_R R$와 $i = k - 1$인 $\bigwedge^{k-1} M \otimes_R N$만 남는다. [[tensor-product-with-a-quotient-ring|몫환과의 텐서곱]]의 (1)에 의해 $\omega \otimes 1$은 $\omega$에 대응하므로 $\Phi_k$가 진술의 동형사상을 준다. 값이 정해진 원소들이 왼쪽을 생성하므로 하나뿐이다. $R$는 순환 가군이고 $\bigwedge^{k-1} M \otimes_R R \cong \bigwedge^{k-1} M$이다.

**(3)** 유한생성 사영 가군의 말을 쓴다. 먼저 모든 $n \ge 0$과 $k \ge 0$에서 $\bigwedge^k(R^n)$이 유한생성 사영임을 $n$에 대한 귀납법으로 보인다. $k = 0$이면 $R$이다. $n = 0$이고 $k \ge 1$이면 영가군이다. $k \ge 1$이고 $n$에서 성립하면, $R^{n+1} \cong R^n \oplus R$이므로 (2)의 (iii)에 의해 $\bigwedge^k(R^{n+1}) \cong \bigwedge^k(R^n) \oplus \bigwedge^{k-1}(R^n)$이고, 유한생성 사영 가군의 (2)와 (4)의 (i)에 의해 유한생성 사영이다.

$P$가 유한생성 사영이면 같은 항목의 (1)의 (iv)에 의해 $\rho \circ s = i_P$인 $\rho : R^n \to P$, $s : P \to R^n$이 있고, $\bigwedge^k \rho \circ \bigwedge^k s$는 $\bigwedge^k P$의 항등함수이다. $Q = \bigwedge^k(R^n)$에도 $\rho' \circ s' = i_Q$인 $\rho' : R^m \to Q$, $s' : Q \to R^m$이 있다. $\rho'' = \bigwedge^k \rho \circ \rho'$, $s'' = s' \circ \bigwedge^k s$라 하면 $\rho'' \circ s''$은 $\bigwedge^k P$의 항등함수이므로 같은 (1)에 의해 $\bigwedge^k P$는 유한생성 사영이다.

**(4)** $k = 0$이면 $R$이므로 유한 표시이다. $k \ge 1$이라 하자. 유한 표시 가군의 (1)에 의해 완전열 $R^n \xrightarrow{u} R^m \xrightarrow{\varphi} M \to 0$이 있다. $\bigwedge^k(R^m)$은 (3)에 의해 유한생성 사영이고, 따라서 유한생성 사영 가군의 (5)의 (i)에 의해 유한 표시이다. (1)에 의해 $\operatorname{Ker} \bigwedge^k \varphi$는 유한생성이므로, 짧은 완전열 $0 \to \operatorname{Ker} \bigwedge^k \varphi \to \bigwedge^k(R^m) \to \bigwedge^k M \to 0$에 유한 표시 가군의 (3)의 (iv)를 쓰면 $\bigwedge^k M$은 유한 표시이다.

**(5)** $g_1, \dots, g_n$이 $G$를 생성하므로 교대 사상과 외거듭제곱의 (3)의 (ii)에 의해 $k > n$이면 $\bigwedge^k G$는 영가군이고, $\bigwedge^n G$는 $g_1 \wedge \cdots \wedge g_n$ 하나로 생성된다. 따라서 진술의 준동형은 많아야 하나이다. 그런 동형사상이 있음을 $n$에 대한 귀납법으로 보인다. $n = 1$이면 $G$를 $R/I_1$과 같은 것으로 보는 동형사상(직합의 (2))이다. $n$에서 성립한다고 하고 $G = \bigoplus_{i=1}^{n} R/I_i$, $C = I_1 + \cdots + I_n$, $N = R/I_{n+1}$이라 하자. 직합의 (9)의 (i)에 의해 $\bigoplus_{i=1}^{n+1} R/I_i \cong G \oplus N$이고, $\bigwedge^{n+1} G$는 영가군이므로 (2)의 (iii), 귀납 가정, 몫환과의 텐서곱의 (4)에 의해
$$
\begin{aligned}
\textstyle\bigwedge^{n+1}(G \oplus N) &\cong \textstyle\bigwedge^n G \otimes_R N \\
&\cong R/C \otimes_R R/I_{n+1} \\
&\cong R/(C + I_{n+1})
\end{aligned}
$$
이다. 오른쪽의 $1 + (C + I_{n+1})$은 $(g_1 \wedge \cdots \wedge g_n) \otimes (1 + I_{n+1})$에, 이것은 다시 $g_1 \wedge \cdots \wedge g_{n+1}$에 대응한다. [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (2)의 (ii)에 의해 $C + I_{n+1} = I_1 + \cdots + I_{n+1}$이다.

$R/(I + J)$가 영가군인 것은 정확히 $I + J = R$일 때이다. 마지막 말은 $\bigwedge^2(\mathbb{Z}_a \oplus \mathbb{Z}_b) \cong \mathbb{Z}_a \otimes_{\mathbb{Z}} \mathbb{Z}_b$((2)의 (iii))과 몫환과의 텐서곱의 (5)에서 나온다.

**(6)** $S^{-1} \bigwedge^k_R M$의 원소는 $\omega \in \bigwedge^k_R M$, $s \in S$로 $\frac{\omega}{s}$로 쓰이고 $\omega$는 $x_1 \wedge \cdots \wedge x_k$ 꼴의 원소의 $R$-일차결합이므로 그런 준동형은 많아야 하나이다. [[tensor-product-and-fractions|텐서곱과 분수가군]]의 (1)의 동형사상을 $\theta$로 쓰면, 다음 세 동형사상의 합성
$$
\begin{aligned}
S^{-1} \textstyle\bigwedge^k_R M &\to S^{-1}R \otimes_R \textstyle\bigwedge^k_R M \\
&\to \textstyle\bigwedge^k_{S^{-1}R}(S^{-1}R \otimes_R M) \\
&\to \textstyle\bigwedge^k_{S^{-1}R}(S^{-1}M)
\end{aligned}
$$
이 구하는 것이다. 첫째는 $\bigwedge^k_R M$에서의 $\theta$의 역이고, 둘째는 $\lambda_S : R \to S^{-1}R$에 대한 교대 사상과 외거듭제곱의 (5), 셋째는 $\bigwedge^k(\theta_M)$이다. $\frac{x_1 \wedge \cdots \wedge x_k}{s}$는 차례로 $\frac{1}{s} \otimes (x_1 \wedge \cdots \wedge x_k)$, $\frac{1}{s}\bigl((1 \otimes x_1) \wedge \cdots \wedge (1 \otimes x_k)\bigr)$, $\frac{1}{s}\bigl(\frac{x_1}{1} \wedge \cdots \wedge \frac{x_k}{1}\bigr)$로 간다. $\mathfrak{p}$에 관한 말은 $S = R - \mathfrak{p}$인 경우이다.
:::

## 예시와 반례

:::example[관계식 하나로 준 가군의 외거듭제곱]
$a, b \in \mathbb{Z}$이고 $M = \mathbb{Z}^2/\mathbb{Z}(a, b)$라 합시다. $u : \mathbb{Z} \to \mathbb{Z}^2$이 $u(1) = ae_1 + be_2$이면 (1)에 의해 $\bigwedge^2 M$은 $\bigwedge^2(\mathbb{Z}^2)$을
$$
\begin{aligned}
u(1) \wedge e_1 &= -b\, e_1 \wedge e_2, \\
u(1) \wedge e_2 &= a\, e_1 \wedge e_2
\end{aligned}
$$
가 생성한 부분가군으로 나눈 것과 동형입니다. (5)에서 두 아이디얼을 $\{0\}$으로 두면 $\bigwedge^2(\mathbb{Z}^2)$은 $e_1 \wedge e_2$를 $1$로 보내는 동형사상으로 $\mathbb{Z}$가 되므로
$$
\textstyle\bigwedge^2 M \cong \mathbb{Z}/(a\mathbb{Z} + b\mathbb{Z})
$$
입니다. $(a, b) = (4, 6)$이면 $\mathbb{Z}_2$이고, $(a, b) = (2, 3)$이면 영가군입니다. $(a, b) = (0, 0)$이면 $\mathbb{Z}$입니다.
:::

:::example[$\mathbb{Z}_4 \oplus \mathbb{Z}_6 \oplus \mathbb{Z}_{10}$의 외거듭제곱]
(5)에 의해 $\bigwedge^3$은 $\mathbb{Z}/(4\mathbb{Z} + 6\mathbb{Z} + 10\mathbb{Z}) = \mathbb{Z}/2\mathbb{Z}$와 동형입니다. $\bigwedge^2$은 (2)의 (iii)을 $M = \mathbb{Z}_4 \oplus \mathbb{Z}_6$, $N = \mathbb{Z}_{10}$에 써서
$$
\begin{aligned}
&\textstyle\bigwedge^2(\mathbb{Z}_4 \oplus \mathbb{Z}_6) \\
&\quad \oplus \bigl((\mathbb{Z}_4 \oplus \mathbb{Z}_6) \otimes_{\mathbb{Z}} \mathbb{Z}_{10}\bigr)
\end{aligned}
$$
와 동형이고, 이것은 $\mathbb{Z}_2 \oplus \mathbb{Z}_2 \oplus \mathbb{Z}_2$와 동형입니다. 세 인자는 $\gcd(4, 6)$, $\gcd(4, 10)$, $\gcd(6, 10)$에서 나옵니다.
:::

:::counterexample[$u$가 단사여도 $u_k$는 단사가 아닐 수 있다]
$K = G = \mathbb{Z}$, $u$가 항등함수, $M = 0$이고 $k = 2$라 합시다. $K \otimes_{\mathbb{Z}} \bigwedge^1 G = \mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z} \cong \mathbb{Z}$이지만 $\bigwedge^2 G = 0$이므로 $u_2$는 영 준동형입니다. (1)의 완전열 왼쪽 끝에 $0$을 붙일 수는 없습니다.
:::

:::counterexample[$R$의 아이디얼의 두 번째 외거듭제곱]
$F$가 체이고 $R = F[X, Y]$([[polynomial-ring-in-several-variables|여러 변수의 다항식환]])이며 $I$가 $X$와 $Y$로 생성한 아이디얼이라 합시다. $I$는 $R$의 부분가군이고 $\bigwedge^2 R = 0$이지만 $\bigwedge^2 I \ne 0$입니다. $\varphi(a, b) = aX + bY$인 전사 $\varphi : R^2 \to I$의 핵을 구합니다. $aX + bY = 0$에서 $X$를 $0$으로 두면 $b(0, Y)\,Y = 0$이므로 $b(0, Y) = 0$이고, $b = cX$인 $c \in R$가 있습니다. 그러면 $a = -cY$이므로 핵은 $(-Y, X)$로 생성됩니다. 위의 예와 같은 계산으로
$$
\textstyle\bigwedge^2 I \cong R/(XR + YR) = R/I
$$
이고, $1 \notin I$이므로 이것은 영가군이 아닙니다. 포함 함수 $I \to R$는 단사이지만 그 $\bigwedge^2$은 단사가 아닙니다.
:::

## 확인 질문

:::check[$k = 3$이고 $J = \{2\}$일 때 (2)의 (ii)의 항은?]
$J^c = \{1, 3\}$이고 $p = 2 > q = 1$인 쌍 하나가 역전이므로 부호는 $-1$입니다. 항은 $-x_2 \otimes (y_1 \wedge y_3)$입니다. $j'(y_1) \wedge j(x_2) \wedge j'(y_3)$에서 $j(x_2)$를 앞으로 한 칸 옮긴 것과 맞습니다.
:::

:::check[$\bigwedge^2(M \oplus N)$에서 $j'(y) \wedge j(x)$는 $D_2$의 어느 원소에 대응하는가?]
$(1, 1)$ 성분이 $-x \otimes y$이고 나머지 성분이 $0$인 원소입니다. $\Phi_2$는 $M$ 쪽을 앞에 두는 것으로 정했으므로 $x \otimes y$는 $j(x) \wedge j'(y)$로 가고, 순서를 바꾸면 부호가 붙습니다.
:::

:::check[$\bigwedge^k M = 0$이면 $\bigwedge^{k+1} M = 0$인가?]
그렇습니다. $\bigwedge^{k+1} M$은 $x_1 \wedge \cdots \wedge x_{k+1}$ 꼴의 원소로 생성되고, 이것은 $(x_1 \wedge \cdots \wedge x_k) \wedge x_{k+1} = 0$입니다. $k = 0$이면 $\bigwedge^0 M = R \ne 0$이므로 가정이 성립하지 않습니다.
:::
