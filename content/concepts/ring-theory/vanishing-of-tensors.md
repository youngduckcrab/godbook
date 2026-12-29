---
title: 텐서가 0이 되는 조건
title_en: When a Tensor Vanishes
aliases: [영텐서 보조정리, 자명하게 0이 되는 텐서, 텐서의 영 판정, null tensor lemma, equational criterion for vanishing, vanishes trivially, vanishing of a sum of pure tensors]
kind: theorem
field: ring-theory
msc: ["13C05", "15A69"]
level: undergrad
summary: "순수 텐서의 합이 0 이 되는 까닭을 스칼라의 식으로 적는다. 왼쪽 자리의 원소들이 가군을 생성하면, 합이 0 인 것은 오른쪽 원소들을 새 원소들의 일차결합으로 고쳐 써서 왼쪽 원소들의 관계식만 남길 수 있다는 것과 같다. 생성하지 않으면 왼쪽에 유한 개의 원소를 더한 뒤에 같은 말이 성립한다."
requires: [integers-modulo-n, field, polynomial-ring-in-several-variables, module, module-homomorphism, submodule, generated-submodule, cyclic-module-and-annihilator, independence-and-basis-of-modules, free-module, monic-relation-of-an-endomorphism, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-of-free-modules, tensor-product-of-modules-examples, symmetry-and-associativity-of-tensor-product, right-exactness-of-tensor-product]
proof: full
sources:
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 4절, Example, p.195, Null tensor lemma 4.14, p.200; 4장 연습문제 4, p.226, 풀이 p.233"
    checked: original
    note: "보조정리 4.14 는 (2)와 같은 진술을 행렬로 적은 것이고, 연습문제 4 가 (4)에 해당한다. 출처의 증명은 둘째 자리의 가군을 유한생성 부분가군으로 줄인 뒤 그 가군으로 가는 전사에 첫째 가군을 텐서곱한다. 여기서는 첫째 자리의 가군으로 가는 전사 Rⁿ → M 에 둘째 가군을 텐서곱하므로 둘째 가군을 줄이는 단계가 없다. p.195 의 Example 은 두 변수가 생성한 아이디얼의 제시 행렬을 적는다. 예시 '두 부정원 사이의 관계'가 쓰는 관계식이 그 행렬의 열이다."
  - ref: mathlib4-modules
    loc: "Mathlib/LinearAlgebra/TensorProduct/Vanishing.lean:72–83, 100–182, 210–221"
    checked: original
    note: "'자명하게 0이 된다'는 말은 이 파일의 VanishesTrivially 를 옮긴 것이다. (1)은 sum_tmul_eq_zero_of_vanishesTrivially, (2)는 vanishesTrivially_iff_sum_tmul_eq_zero, (3)의 (ii)는 vanishesTrivially_iff_sum_tmul_eq_zero_of_rTensor_injective 이다. (2)의 증명의 줄거리도 이 파일의 것과 같다. 파일은 (2)를 Altman 과 Kleiman 의 책의 보조정리로 소개한다."
  - ref: stacks-project-algebra
    loc: "Flat modules 절(Section 00H9), algebra.tex:8987–9041 (Lemma 00HK 와 그 앞의 정의)"
    checked: original
    note: "출처는 가군 안의 관계 Σfᵢxᵢ = 0 이 자명하다는 말을 같은 꼴의 식으로 정의하고, Lemma 00HK 의 증명에서 아이디얼과 가군의 텐서곱에 (2)의 논법을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $N$이 $R$-가군이라 하자. 부분가군은 [[submodule|부분가군]]의 뜻, 생성과 $\operatorname{span}_R$, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, $R$-준동형은 [[module-homomorphism|가군 준동형]]의 것이다. 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것이고, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다. $n$은 $0$ 이상인 정수이고 $x_1, \dots, x_n$은 $M$의 원소의 열, $y_1, \dots, y_n$은 $N$의 원소의 열이다.

**자명하게 $0$이 된다.** 두 열 $x_1, \dots, x_n$과 $y_1, \dots, y_n$이 ($N$에서) **자명하게 $0$이 된다**(vanish trivially)는 것은 정확히, $0$ 이상인 정수 $k$와 $z_1, \dots, z_k \in N$과 $a_{ij} \in R$($1 \le i \le n$, $1 \le j \le k$)가 있어
$$
\begin{aligned}
y_i &= \sum_{j=1}^{k} a_{ij} z_j \quad (1 \le i \le n), \\
0 &= \sum_{i=1}^{n} a_{ij} x_i \quad (1 \le j \le k)
\end{aligned}
$$
인 것이다. $k = 0$일 수 있는 것은 정확히 모든 $y_i$가 $0$일 때이다. $n = 0$이면 두 빈 열은 $k = 0$으로 자명하게 $0$이 된다.

다음이 성립한다.

1. (충분하다) 두 열이 자명하게 $0$이 되면 $M \otimes_R N$에서 $\sum_{i=1}^{n} x_i \otimes y_i = 0$이다.
2. (생성하면 필요하기도 하다) $x_1, \dots, x_n$이 $M$을 생성하면, $M \otimes_R N$에서 $\sum_{i=1}^{n} x_i \otimes y_i = 0$인 것은 정확히 두 열이 자명하게 $0$이 될 때이다.
3. (부분가군에서) $M_0 = \operatorname{span}_R(x_1, \dots, x_n)$이라 하자.
   - (i) 두 열이 자명하게 $0$이 되는 것은 정확히 $M_0 \otimes_R N$에서 $\sum_{i=1}^{n} x_i \otimes y_i = 0$일 때이다.
   - (ii) 포함 함수 $j : M_0 \to M$에 대하여 $j \otimes i_N : M_0 \otimes_R N \to M \otimes_R N$이 단사이면, $M \otimes_R N$에서 $\sum_{i=1}^{n} x_i \otimes y_i = 0$인 것은 정확히 두 열이 자명하게 $0$이 될 때이다.
4. (일반적인 경우) 다음 셋은 서로 같다.
   - (i) $M \otimes_R N$에서 $\sum_{i=1}^{n} x_i \otimes y_i = 0$이다.
   - (ii) $n$ 이상인 정수 $m$과 $x_{n+1}, \dots, x_m \in M$이 있어, $y_{n+1} = \cdots = y_m = 0_N$으로 두면 두 열 $x_1, \dots, x_m$과 $y_1, \dots, y_m$이 자명하게 $0$이 된다.
   - (iii) 모든 $x_i$를 품는 $M$의 유한생성 부분가군 $M_1$이 있어 $M_1 \otimes_R N$에서 $\sum_{i=1}^{n} x_i \otimes y_i = 0$이다.

   이때 $A$가 $M$의 유한생성 부분가군이면 (ii)의 $x_1, \dots, x_m$은 $A \subseteq \operatorname{span}_R(x_1, \dots, x_m)$이도록 잡을 수 있고, (iii)의 $M_1$은 $A \subseteq M_1$이도록 잡을 수 있다.
5. (순수 텐서 하나) $x \in M$, $y \in N$이고 $I = \operatorname{Ann}_R(x)$가 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 소멸 아이디얼이라 하자. $Rx \otimes_R N$에서 $x \otimes y = 0$인 것은 정확히 $y \in IN$일 때이다. $IN$은 [[monic-relation-of-an-endomorphism|아이디얼과 가군의 곱]]이다. 따라서 $y \in IN$이면 $M \otimes_R N$에서도 $x \otimes y = 0$이다.
6. (자리를 바꾼 꼴) $y_1, \dots, y_n$이 $N$을 생성하면, $M \otimes_R N$에서 $\sum_{i=1}^{n} x_i \otimes y_i = 0$인 것은 정확히 $0$ 이상인 정수 $k$와 $w_1, \dots, w_k \in M$과 $a_{ij} \in R$가 있어 모든 $i$에서 $x_i = \sum_{j=1}^{k} a_{ij} w_j$이고 모든 $j$에서 $\sum_{i=1}^{n} a_{ij} y_i = 0$일 때이다.
7. (생성한다는 가정) (2)에서 $x_1, \dots, x_n$이 $M$을 생성한다는 가정을 뺄 수 없다. $R = M = \mathbb{Z}$, $N = \mathbb{Z}_2$, $n = 1$, $x_1 = 2$, $y_1 = [1]$이면 $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$에서 $2 \otimes [1] = 0$이지만 길이 $1$인 두 열 $2$와 $[1]$은 자명하게 $0$이 되지 않는다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $N$ be $R$-modules. Submodules are those of submodules, generation, $\operatorname{span}_R$ and finite generation are those of generated submodules and finitely generated modules, and $R$-homomorphisms are those of module homomorphisms. Tensor products are those of the tensor product of modules, and the tensor product of homomorphisms is that of the tensor product of module homomorphisms. Here $n$ is an integer with $n \ge 0$, $x_1, \dots, x_n$ is a sequence of elements of $M$, and $y_1, \dots, y_n$ is a sequence of elements of $N$.

**Vanishing trivially.** The two sequences $x_1, \dots, x_n$ and $y_1, \dots, y_n$ **vanish trivially** (in $N$) if and only if there are an integer $k \ge 0$, elements $z_1, \dots, z_k \in N$ and $a_{ij} \in R$ ($1 \le i \le n$, $1 \le j \le k$) with
$$
\begin{aligned}
y_i &= \sum_{j=1}^{k} a_{ij} z_j \quad (1 \le i \le n), \\
0 &= \sum_{i=1}^{n} a_{ij} x_i \quad (1 \le j \le k).
\end{aligned}
$$
One can take $k = 0$ exactly when every $y_i$ is $0$. If $n = 0$, the two empty sequences vanish trivially with $k = 0$.

The following hold.

1. (Sufficiency) If the two sequences vanish trivially, then $\sum_{i=1}^{n} x_i \otimes y_i = 0$ in $M \otimes_R N$.
2. (Necessity for generators) If $x_1, \dots, x_n$ generate $M$, then $\sum_{i=1}^{n} x_i \otimes y_i = 0$ in $M \otimes_R N$ if and only if the two sequences vanish trivially.
3. (In submodules) Let $M_0 = \operatorname{span}_R(x_1, \dots, x_n)$.
   - (i) The two sequences vanish trivially if and only if $\sum_{i=1}^{n} x_i \otimes y_i = 0$ in $M_0 \otimes_R N$.
   - (ii) If $j \otimes i_N : M_0 \otimes_R N \to M \otimes_R N$ is injective for the inclusion $j : M_0 \to M$, then $\sum_{i=1}^{n} x_i \otimes y_i = 0$ in $M \otimes_R N$ if and only if the two sequences vanish trivially.
4. (The general case) The following three are equivalent.
   - (i) $\sum_{i=1}^{n} x_i \otimes y_i = 0$ in $M \otimes_R N$.
   - (ii) There are an integer $m \ge n$ and $x_{n+1}, \dots, x_m \in M$ such that, with $y_{n+1} = \cdots = y_m = 0_N$, the two sequences $x_1, \dots, x_m$ and $y_1, \dots, y_m$ vanish trivially.
   - (iii) There is a finitely generated submodule $M_1$ of $M$ containing every $x_i$ such that $\sum_{i=1}^{n} x_i \otimes y_i = 0$ in $M_1 \otimes_R N$.

   In this case, if $A$ is a finitely generated submodule of $M$, then $x_1, \dots, x_m$ in (ii) can be taken with $A \subseteq \operatorname{span}_R(x_1, \dots, x_m)$, and $M_1$ in (iii) can be taken with $A \subseteq M_1$.
5. (One pure tensor) Let $x \in M$, $y \in N$, and let $I = \operatorname{Ann}_R(x)$ be the annihilator of cyclic modules and annihilators. Then $x \otimes y = 0$ in $Rx \otimes_R N$ if and only if $y \in IN$. Here $IN$ is the product of an ideal and a module. Hence if $y \in IN$, then $x \otimes y = 0$ in $M \otimes_R N$ as well.
6. (With the places exchanged) If $y_1, \dots, y_n$ generate $N$, then $\sum_{i=1}^{n} x_i \otimes y_i = 0$ in $M \otimes_R N$ if and only if there are an integer $k \ge 0$, elements $w_1, \dots, w_k \in M$ and $a_{ij} \in R$ with $x_i = \sum_{j=1}^{k} a_{ij} w_j$ for every $i$ and $\sum_{i=1}^{n} a_{ij} y_i = 0$ for every $j$.
7. (The assumption on generators) The assumption in (2) that $x_1, \dots, x_n$ generate $M$ cannot be dropped. If $R = M = \mathbb{Z}$, $N = \mathbb{Z}_2$, $n = 1$, $x_1 = 2$ and $y_1 = [1]$, then $2 \otimes [1] = 0$ in $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$, but the two sequences $2$ and $[1]$ of length $1$ do not vanish trivially.
:::

## 직관

텐서곱에서 스칼라는 두 자리 사이를 오갈 수 있습니다. $x_1 \otimes y_1 + \cdots + x_n \otimes y_n$이 $0$이라는 것을 가장 단순하게 보이는 방법은 이렇습니다. 오른쪽의 $y_i$를 모두 몇 개의 원소 $z_j$의 일차결합으로 고쳐 쓰고, 계수를 왼쪽으로 옮겨 $z_j$마다 모읍니다. $z_j$의 짝이 되는 왼쪽 원소는 $\sum_i a_{ij} x_i$이고, 이것이 모두 $0$이면 합은 $0$입니다. 이런 식이 있을 때 자명하게 $0$이 된다고 부릅니다.

정리는 $x_i$들이 $M$을 생성하기만 하면 $0$이 되는 까닭이 이것뿐이라고 말합니다. $a_{1j}x_1 + \cdots + a_{nj}x_n = 0$은 생성원 사이의 관계식입니다. $M$은 생성원과 관계식으로 정해지므로, $M \otimes_R N$에서 $0$이 되는 까닭도 관계식에서만 나옵니다.

$x_i$들이 $M$을 생성하지 않으면 이야기가 달라집니다. $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$에서 $2 \otimes [1] = 1 \otimes 2[1] = 0$인데, 이 계산은 $1$이라는 원소를 빌려 씁니다. $2$만 가지고는 할 수 없는 계산입니다. (4)는 빌려 쓰는 원소가 언제나 유한 개로 충분하다고 말합니다. [[tensor-product-of-modules|가군의 텐서곱]]의 (7)이 그런 원소들이 있다고 알려 주고, 이 정리는 그 원소들까지 넣은 관계식이 어떤 모양인지를 알려 줍니다.

## 증명

:::idea
생성원 $x_1, \dots, x_n$은 전사 $R^n \to M$을 준다. 여기에 $N$을 텐서곱하면 핵이 무엇으로 생성되는지 알고, $R^n \otimes_R N$에서는 좌표를 비교할 수 있다.
:::

:::hint
$e_i$를 $x_i$로 보내는 $\varepsilon : R^n \to M$에 대하여 $\sum_i e_i \otimes y_i$는 $\varepsilon \otimes i_N$의 핵에 속한다. 그 핵의 원소는 어떤 꼴인가?
:::

:::hint
(4)에서는 [[tensor-product-of-modules|가군의 텐서곱]]의 (7)의 (ii)로 유한생성 부분가군 $M_1$을 얻고, $M_1$의 생성원을 $x_1, \dots, x_n$ 뒤에 이어 붙여 보라.
:::

:::proof
정의에 덧붙인 두 문장을 먼저 본다. $k = 0$이면 첫째 식의 오른쪽은 빈 합이므로 모든 $y_i$가 $0$이고, 거꾸로 모든 $y_i$가 $0$이면 $k = 0$으로 두 식이 성립한다. 둘째 식은 $j$가 없으므로 조건이 없다. $n = 0$이면 $y_i$가 없으므로 $k = 0$으로 된다.

**(1)** 가군의 텐서곱의 (2)에 의해
$$
\begin{aligned}
\sum_{i=1}^{n} x_i \otimes y_i &= \sum_{i=1}^{n} \sum_{j=1}^{k} x_i \otimes (a_{ij} z_j) \\
&= \sum_{j=1}^{k} \Bigl(\sum_{i=1}^{n} a_{ij} x_i\Bigr) \otimes z_j \\
&= \sum_{j=1}^{k} 0_M \otimes z_j = 0
\end{aligned}
$$
이다.

**(2)** 자명하게 $0$이 되면 합이 $0$인 것은 (1)이다. 거꾸로 $\sum_i x_i \otimes y_i = 0$이라 하자. $n = 0$이면 두 빈 열은 자명하게 $0$이 되므로 $n \ge 1$이라 하자. [[free-module|자유 가군과 기저의 보편 성질]]의 (2)에 의해 모든 $i$에서 $e_i$를 $x_i$로 보내는 $R$-준동형 $\varepsilon : R^n \to M$이 있고, $x_1, \dots, x_n$이 $M$을 생성하므로 $\varepsilon$은 전사이다. $R^n \otimes_R N$의 원소 $t = \sum_{i=1}^{n} e_i \otimes y_i$에 대하여
$$
(\varepsilon \otimes i_N)(t) = \sum_{i=1}^{n} x_i \otimes y_i = 0
$$
이다. [[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]의 (1)의 (i)에 의해 $\operatorname{Ker}(\varepsilon \otimes i_N)$은 $c \in \operatorname{Ker} \varepsilon$, $z \in N$인 $c \otimes z$ 전체가 생성하고, $r(c \otimes z) = (rc) \otimes z$이며 $rc \in \operatorname{Ker} \varepsilon$이다. 따라서 $0$ 이상인 정수 $k$와 $c_1, \dots, c_k \in \operatorname{Ker} \varepsilon$, $z_1, \dots, z_k \in N$이 있어 $t = \sum_{j=1}^{k} c_j \otimes z_j$이다.

$c_j$의 $i$번째 성분을 $a_{ij}$라 하면 $c_j = \sum_{i=1}^{n} a_{ij} e_i$이다. $\varepsilon(c_j) = 0$이므로 모든 $j$에서 $\sum_{i=1}^{n} a_{ij} x_i = 0$이다. 또
$$
\begin{aligned}
t &= \sum_{j=1}^{k} \sum_{i=1}^{n} (a_{ij} e_i) \otimes z_j \\
&= \sum_{i=1}^{n} e_i \otimes \Bigl(\sum_{j=1}^{k} a_{ij} z_j\Bigr)
\end{aligned}
$$
이다. $e_1, \dots, e_n$은 $R^n$의 [[independence-and-basis-of-modules|기저]]이므로 [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (1)에 의해 $t$를 $\sum_i e_i \otimes y'_i$로 쓰는 방법은 한 가지뿐이다. 따라서 모든 $i$에서 $y_i = \sum_{j=1}^{k} a_{ij} z_j$이다.

**(3)** (i) 자명하게 $0$이 된다는 조건의 두 식은 $N$ 안의 등식과 $x_1, \dots, x_n$의 일차결합에 관한 등식이다. 뒤의 등식은 $M_0$에서 읽어도 $M$에서 읽어도 같다. $x_1, \dots, x_n$은 $M_0$을 생성하므로 $M_0$에 (2)를 쓰면 된다.

(ii) $j \otimes i_N$은 $M_0 \otimes_R N$의 원소 $\sum_i x_i \otimes y_i$를 $M \otimes_R N$의 원소 $\sum_i x_i \otimes y_i$로 보낸다. 단사이므로 한쪽이 $0$인 것은 정확히 다른 쪽이 $0$일 때이고, (i)에서 결론이 나온다.

**(4)** $A$를 $M$의 유한생성 부분가군이라 하자. 조건이 없을 때는 $A = \{0_M\}$으로 둔다.

(i)이 성립한다고 하자. 가군의 텐서곱의 (7)의 (ii)에 의해 $A$와 모든 $x_i$를 품는 $M$의 유한생성 부분가군 $M_1$이 있어 $M_1 \otimes_R N$에서 $\sum_{i=1}^{n} x_i \otimes y_i = 0$이다. 이것이 $A \subseteq M_1$인 (iii)이다.

(iii)이 성립한다고 하자. $M_1$을 생성하는 유한 열을 $x_1, \dots, x_n$ 뒤에 이어 붙여 $x_1, \dots, x_m$이라 하면 이 열은 $M_1$을 생성한다. $y_{n+1} = \cdots = y_m = 0_N$으로 두면 $M_1 \otimes_R N$에서 $\sum_{i=1}^{m} x_i \otimes y_i = \sum_{i=1}^{n} x_i \otimes y_i = 0$이다. $M_1$에 (2)를 쓰면 두 열 $x_1, \dots, x_m$과 $y_1, \dots, y_m$은 자명하게 $0$이 된다. 이것이 (ii)이고, $\operatorname{span}_R(x_1, \dots, x_m) = M_1$이므로 $A \subseteq M_1$이면 $A \subseteq \operatorname{span}_R(x_1, \dots, x_m)$이다.

(ii)가 성립한다고 하자. (1)에 의해 $M \otimes_R N$에서 $\sum_{i=1}^{m} x_i \otimes y_i = 0$이고, $i > n$인 항은 $x_i \otimes 0_N = 0$이므로 (i)이 성립한다.

**(5)** $x$는 $Rx$를 생성하므로 (2)를 $n = 1$로 $Rx$에 쓴다. $x \otimes y = 0$인 것은 정확히 $a_1, \dots, a_k \in R$와 $z_1, \dots, z_k \in N$이 있어 $y = \sum_{j=1}^{k} a_j z_j$이고 모든 $j$에서 $a_j x = 0$, 곧 $a_j \in I$일 때이다. 아이디얼과 가군의 곱의 정의에 의해 이런 $y$ 전체가 $IN$이다. $y \in IN$이면 길이 $1$인 두 열 $x$와 $y$는 자명하게 $0$이 되므로 (1)에 의해 $M \otimes_R N$에서도 $x \otimes y = 0$이다.

**(6)** [[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 (1)의 동형사상 $c_{M,N}$은 $\sum_i x_i \otimes y_i$를 $N \otimes_R M$의 원소 $\sum_i y_i \otimes x_i$로 보낸다. $N \otimes_R M$에 (2)를 쓰면 된다.

**(7)** $2 \otimes [1] = 1 \otimes 2[1] = 1 \otimes [0] = 0$이다. 두 열이 자명하게 $0$이 된다면 정수 $a_1, \dots, a_k$와 $z_1, \dots, z_k \in \mathbb{Z}_2$가 있어 $[1] = \sum_j a_j z_j$이고 모든 $j$에서 $a_j \cdot 2 = 0$이다. 그러면 모든 $a_j$가 $0$이므로 $[1] = [0]$이 되어 모순이다. $\mathbb{Z}_2$는 [[integers-modulo-n|법 n의 정수]]이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_4 \otimes_{\mathbb{Z}} \mathbb{Z}_6$에서 $[1] \otimes [2] = 0$]
$\mathbb{Z}_4$는 $[1]_4$로 생성되고 $\operatorname{Ann}_{\mathbb{Z}}([1]_4) = 4\mathbb{Z}$입니다. (5)에 의해 $[1]_4 \otimes y = 0$인 것은 정확히 $y \in 4\mathbb{Z}_6 = \{[0], [2], [4]\}$일 때입니다. $y = [2]_6$이면 $[2]_6 = 4[2]_6$이므로 $k = 1$, $a_{11} = 4$, $z_1 = [2]_6$이 정의의 식을 만족합니다. $y = [3]_6$은 $4\mathbb{Z}_6$에 속하지 않으므로 $[1]_4 \otimes [3]_6$은 $0$이 아닙니다.
:::

:::example[원소를 하나 빌려 오기]
$\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$의 $2 \otimes [1] = 0$을 (4)의 (ii)의 꼴로 적어 봅시다. $x_1 = 2$, $y_1 = [1]$에 $x_2 = 1$, $y_2 = [0]$을 덧붙입니다. $k = 1$, $z_1 = [1]$, $a_{11} = 1$, $a_{21} = -2$로 두면 $a_{11}z_1 = [1] = y_1$, $a_{21}z_1 = [-2] = [0] = y_2$이고 $a_{11}x_1 + a_{21}x_2 = 2 - 2 = 0$입니다.
:::

:::example[두 부정원 사이의 관계]
$F$가 [[field|체]]이고 $R = F[X, Y]$가 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며 $I = \{Xp + Yq : p, q \in R\}$라 합시다. $I$의 생성원 $X$, $Y$ 사이의 관계식은 모두 $YX - XY = 0$의 배수입니다. $aX + bY = 0$이면 $aX = -bY$에 나타나는 단항식은 모두 $X$와 $Y$를 함께 인수로 가지므로 $a = cY$로 쓰이고, $cXY = -bY$에서 $b = -cX$입니다.

그러므로 $R$-가군 $N$의 원소 $y_1$, $y_2$에 대하여 $I \otimes_R N$에서 $X \otimes y_1 + Y \otimes y_2 = 0$인 것은 정확히 $y_1 = Yz$, $y_2 = -Xz$인 $z \in N$이 있을 때입니다. (2)의 식에서 $a_{1j} = c_jY$, $a_{2j} = -c_jX$이고 $z = \sum_j c_j z_j$로 두면 됩니다. $N = R$이면 $X \otimes Y - Y \otimes X$는 $z = 1$로 $0$이 됩니다. $N = I$이면 $Y = Yz$인 $z$는 $1$뿐인데 $1 \notin I$이므로 $0$이 아닙니다. [[tensor-product-of-modules-examples|가군의 텐서곱의 예]]의 (3)의 원소를 다른 방법으로 본 것입니다.
:::

:::counterexample[$z_j$를 $y_i$들이 생성한 부분가군에서 고를 수 없는 경우]
$R = \mathbb{Z}$, $M = \mathbb{Z}_2$, $N = \mathbb{Z}$, $x_1 = [1]$, $y_1 = 2$라 합시다. $x_1$은 $M$을 생성하고 $[1] \otimes 2 = [2] \otimes 1 = 0$입니다. 정의의 식은 $z_1 = 1$, $a_{11} = 2$로 만족됩니다. 그런데 $z_j$를 모두 $\operatorname{span}_{\mathbb{Z}}(y_1) = 2\mathbb{Z}$에서 고를 수는 없습니다. $a_{1j}[1] = [0]$이면 $a_{1j}$가 짝수이고, 그러면 $\sum_j a_{1j}z_j$는 $4$의 배수여서 $2$가 되지 않습니다. 자명하게 $0$이 되는지는 $y_i$들이 어느 가군 $N$ 안에 있는지에 따라 달라집니다.
:::

## 확인 질문

:::check[$x_1, \dots, x_n$이 $M$의 기저이면 (2)는 무엇을 말하는가?]
모든 $y_i$가 $0$일 때만 합이 $0$이라는 말이 됩니다. $x_i$들이 일차독립이므로 $\sum_i a_{ij}x_i = 0$에서 모든 $a_{ij}$가 $0$이고, 그러면 $y_i = \sum_j a_{ij}z_j = 0$입니다. [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (1)과 맞습니다.
:::

:::check[$x_i$들이 $M$을 생성하지 않아도 (2)의 결론을 쓸 수 있는 때는 언제인가?]
(3)의 (ii)에 의해, $x_i$들이 생성한 부분가군 $M_0$에 대하여 $M_0 \otimes_R N \to M \otimes_R N$이 단사이면 됩니다. 예컨대 $N$에 길이가 유한한 기저가 있으면 [[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]의 (4)에 의해 이 준동형은 단사입니다.
:::
