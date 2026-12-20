---
title: 선형 부호
title_en: Linear Code
aliases: [선형 부호의 차원, 이진 선형 부호, linear code, dimension of a linear code, binary linear code, group code]
kind: definition
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 유한체 F 위의 길이 n 인 선형 부호는 Fⁿ 의 부분공간이다. 선형 부호는 블록 부호이고, 그 차원 k 는 0 이상 n 이하이며 부호어는 q^k 개이다. 행렬의 핵과 행렬의 열의 생성은 선형 부호이고, F = ℤ_p 이면 공집합이 아니고 덧셈에 닫힌 부분집합이 곧 선형 부호이다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, prime-number, field, order-of-a-finite-field, integers-modulo-n, finite-integral-domain-is-a-field, power-in-a-group, subgroup, subgroup-criteria, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, basis-extension-over-a-field, number-of-elements-of-finite-vector-space, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, block-code-and-minimum-distance]
sources:
  - ref: judson-abstract-algebra
    loc: "8.2절 Linear Codes 첫 문단(group code 의 정의), p.98; 8.2절 null space 의 정의, Theorem 8.21 과 그 뒤의 linear code 의 정의, p.100; 8.3절 Example 8.23 과 Table 8.24, p.101–102; 8.6절 Exercises 2(p.109), 7(p.110), 20(p.111); 22.2절 Polynomial Codes 첫 문단, p.282; 부록 B 힌트 8.6.2, p.323"
    checked: original
    note: "출처는 이진 블록 부호만 다룬다. 8.2절 첫 문단은 ℤ₂ⁿ 의 부분군인 블록 부호를 group code 라 하고, group code 인지 보려면 두 부호어의 합이 다시 부호어인지만 보면 되며, 모든 부호어가 자기 자신의 역원이므로 역원을 볼 필요가 없고 0 이 부호어인지도 볼 필요가 없다고 적는다. 이 항목의 (5)는 그 판정을 F = ℤ_p 로 넓힌 것이고, 공집합이 아니라는 조건을 (다)에 적었다. 8.2절은 H ∈ M_{m×n}(ℤ₂) 의 null space Null(H) 를 Hx = 0 인 x 전체로 정의하고, Theorem 8.21 에서 그것이 group code 임을 보인 뒤 'A code is a linear code if it is determined by the null space of some matrix' 라고 정의한다. 22.2절 첫 문단도 선형 부호를 행렬 H ∈ M_{k×n}(ℤ₂) 의 null space 로 적는다. 이 항목은 선형 부호를 Fⁿ 의 부분공간으로 정의하고, 행렬의 핵이 선형 부호라는 것은 (2)의 (i)이다. Exercise 2 는 0000 이 없는 네 단어 (0110) (1001) (1010) (1100) 이 group code 가 될 수 없는 까닭을 덧셈 없이 설명하라고 하고, Exercise 7 은 네 행렬의 null space 를 구해 어떤 (n, k)-블록 부호인지 묻는다. Exercise 20 은 선형 부호의 무게가 짝수인 부호어 전체도 선형 부호임을 보이라고 한다. 예시 '여덟 부호어를 갖는 이진 선형 부호' 의 부호는 Example 8.23 에서 구한 null space 이고 Table 8.24 의 부호어 열과 같다. 반례 '영벡터가 없는 이진 블록 부호' 의 블록 부호는 Exercise 2 의 것이고, 부록 B 의 힌트 8.6.2(p.323)는 그 답을 '(0000) ∉ C' 라고 적는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체, 블록 부호, 이진 블록 부호, 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이다. $F^n$, 영벡터 $0$, 정수배 $q \cdot x$는 [[vector-space-over-a-field|체 위의 벡터공간]]의 것이고, 부분공간과 생성 $\operatorname{span}_F$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이며, 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. $M_{m \times n}(F)$와 $k$번째 열은 [[matrix-over-a-ring|환 위의 행렬]]의 것, $Ax$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것, 계수 $\operatorname{rank} A$는 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 것이다.

**선형 부호.** $F$가 유한체이고 $n$이 자연수라 하자. $F^n$의 부분공간 $C$를 $F$ 위의 **길이 $n$인 선형 부호**(linear code of length $n$)라 한다. 아래 (1)에 의해 $C$는 블록 부호이고 $F$ 위에서 유한차원이며, $k = \dim_F C$를 $C$의 **차원**(dimension)이라 한다. $F = \mathbb{Z}_2$일 때 $C$를 **이진 선형 부호**(binary linear code)라 한다.

다음이 성립한다. 아래에서 $F$는 유한체, $q = |F|$, $n$은 자연수이다.

1. (블록 부호로서) $C$가 $F$ 위의 길이 $n$인 선형 부호라 하자.
   - (i) $C$는 $F$ 위의 길이 $n$인 블록 부호이다. $0 \in C$이고, $x, y \in C$이며 $\alpha \in F$이면 $x + y$, $x - y$, $\alpha x$는 $C$에 속한다.
   - (ii) $C$는 유한차원이고 $k = \dim_F C$는 $0 \le k \le n$인 정수이다. $k = 0$인 것은 정확히 $C = \{0\}$일 때이고, $k = n$인 것은 정확히 $C = F^n$일 때이다.
   - (iii) $C$는 유한집합이고 $|C| = q^k$이다.
   - (iv) $|C| \ge 2$인 것은 정확히 $C \ne \{0\}$일 때이고, 정확히 $k \ge 1$일 때이다. 따라서 $d_{\min}(C)$가 정해지는 것은 정확히 $k \ge 1$일 때이다.
2. (행렬로 정한 선형 부호) $m$, $r$이 자연수라 하자.
   - (i) $H \in M_{m \times n}(F)$이면 $\operatorname{Ker} T_H = \{x \in F^n : Hx = 0\}$은 $F$ 위의 길이 $n$인 선형 부호이고, 그 차원은 $n - \operatorname{rank} H$이다.
   - (ii) $G \in M_{n \times r}(F)$이고 $G$의 $k$번째 열이 $\mathbf{g}_k$이면, $\operatorname{Ran} T_G = \{Gx : x \in F^r\}$는 $\operatorname{span}_F(\mathbf{g}_1, \dots, \mathbf{g}_r)$와 같고, $F$ 위의 길이 $n$인 선형 부호이며, 그 차원은 $\operatorname{rank} G$이고 $\operatorname{rank} G \le r$이다.
   - (iii) 특히 $F^n$의 원소의 길이 $r$인 열 $v_1, \dots, v_r$의 생성 $\operatorname{span}_F(v_1, \dots, v_r)$은 차원이 $r$ 이하인 $F$ 위의 길이 $n$인 선형 부호이다.
3. (교집합) $C$와 $D$가 $F$ 위의 길이 $n$인 선형 부호이면 $C \cap D$도 그렇다.
4. ($\{0\}$과 $F^n$) $\{0\}$과 $F^n$은 $F$ 위의 길이 $n$인 선형 부호이고, 차원은 각각 $0$과 $n$이다.
5. (원소가 소수 개인 체) $p$가 소수이고 $F = \mathbb{Z}_p$라 하자. $F^n$의 부분집합 $C$에 대하여 다음 셋은 서로 같다.
   - (가) $C$는 선형 부호이다.
   - (나) $C$는 덧셈군 $(F^n, +)$의 부분군이다.
   - (다) $C \ne \emptyset$이고, 모든 $x, y \in C$에 대하여 $x + y \in C$이다.
:::

:::english
Finite fields, block codes, binary block codes and the minimum distance $d_{\min}(C)$ are those of the entry on block codes and minimum distance. $F^n$, the zero vector, integer multiples, subspaces, span, finite dimension, $\dim_F$, matrices, matrix-vector products, $T_A$, $\operatorname{Ker}$, $\operatorname{Ran}$ and $\operatorname{rank}$ are those of the corresponding entries over a field.

**Linear codes.** Let $F$ be a finite field and $n$ a natural number. A subspace $C$ of $F^n$ is called a **linear code** of length $n$ over $F$. By (1) below, $C$ is a block code and is finite-dimensional over $F$; $k = \dim_F C$ is called the **dimension** of $C$. If $F = \mathbb{Z}_2$, $C$ is called a **binary linear code**.

Below $F$ is a finite field, $q = |F|$ and $n$ is a natural number.

1. (As a block code) Let $C$ be a linear code of length $n$ over $F$.
   - (i) $C$ is a block code of length $n$ over $F$. $0 \in C$, and $x + y$, $x - y$, $\alpha x$ lie in $C$ for $x, y \in C$ and $\alpha \in F$.
   - (ii) $C$ is finite-dimensional and $k = \dim_F C$ is an integer with $0 \le k \le n$. $k = 0$ exactly when $C = \{0\}$, and $k = n$ exactly when $C = F^n$.
   - (iii) $C$ is finite and $|C| = q^k$.
   - (iv) $|C| \ge 2$ exactly when $C \ne \{0\}$, and exactly when $k \ge 1$. Hence $d_{\min}(C)$ is defined exactly when $k \ge 1$.
2. (Linear codes given by matrices) Let $m$, $r$ be natural numbers.
   - (i) If $H \in M_{m \times n}(F)$, then $\operatorname{Ker} T_H = \{x \in F^n : Hx = 0\}$ is a linear code of length $n$ over $F$ of dimension $n - \operatorname{rank} H$.
   - (ii) If $G \in M_{n \times r}(F)$ has $k$-th column $\mathbf{g}_k$, then $\operatorname{Ran} T_G = \{Gx : x \in F^r\}$ equals $\operatorname{span}_F(\mathbf{g}_1, \dots, \mathbf{g}_r)$, is a linear code of length $n$ over $F$, and has dimension $\operatorname{rank} G \le r$.
   - (iii) In particular the span of a sequence $v_1, \dots, v_r$ of elements of $F^n$ is a linear code of length $n$ over $F$ of dimension at most $r$.
3. (Intersections) If $C$ and $D$ are linear codes of length $n$ over $F$, so is $C \cap D$.
4. ($\{0\}$ and $F^n$) $\{0\}$ and $F^n$ are linear codes of length $n$ over $F$, of dimensions $0$ and $n$.
5. (Fields with a prime number of elements) Let $p$ be a prime and $F = \mathbb{Z}_p$. For a subset $C$ of $F^n$ the following three conditions are equivalent: (a) $C$ is a linear code; (b) $C$ is a subgroup of the additive group $(F^n, +)$; (c) $C \ne \emptyset$ and $x + y \in C$ for all $x, y \in C$.
:::

## 직관

블록 부호는 $F^n$의 아무 부분집합이었습니다. 선형 부호는 여기에 "부호어끼리 더하거나 스칼라배해도 부호어"라는 조건을 더한 것입니다. 이 조건 하나로 부호어 전체가 기저의 일차결합으로 적히므로, $q^k$개의 부호어를 모두 적어 두지 않아도 기저를 이루는 $k$개의 부호어만 알면 됩니다.

선형 부호를 얻는 방법은 둘입니다. 하나는 단어 몇 개를 주고 그 생성을 잡는 것((2)의 (ii), (iii))이고, 다른 하나는 행렬 $H$를 주고 $Hx = 0$인 단어 전체를 잡는 것((2)의 (i))입니다. 앞의 것은 "부호어를 어떻게 만드는가", 뒤의 것은 "받은 단어가 부호어인지 어떻게 알아보는가"에 해당합니다. 이 단원의 생성 행렬과 검사 행렬이 이 두 방법을 정리합니다.

(5)는 원소가 소수 개인 체에서는 스칼라배를 따로 볼 필요가 없다는 말입니다. $\mathbb{Z}_p$의 원소는 $[1]$을 몇 번 더한 것이므로, 덧셈에 닫혀 있으면 스칼라배에도 닫혀 있습니다. 증명이 이 사실을 쓰므로 (5)는 $\mathbb{Z}_p$에서만 진술합니다.

## 증명

:::idea
(1)–(4)는 부분공간과 차원에 관한 앞 강의의 사실을 그대로 옮긴 것이다. (5)는 유한군에서 "공집합이 아니고 연산에 닫혀 있으면 부분군"이라는 판정과, $\mathbb{Z}_p$의 원소가 $[1]$의 정수배라는 것을 쓴다.
:::

:::proof
**(1)의 증명.** (i): $C \subseteq F^n$이므로 블록 부호이다. 부분공간의 정의에 의해 $0 \in C$이고 $x + y$, $\alpha x$가 $C$에 속한다. [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)의 (ii)에 의해 $C$는 군 $(F^n, +)$의 부분군이므로, [[subgroup|부분군]]의 (2)에 의해 $-y \in C$이고 $x - y = x + (-y) \in C$이다.

(ii): [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $F^n$은 $n$차원이다. [[basis-extension-over-a-field|체 위의 기저 늘리기]]의 (5)에 의해 $C$는 유한차원이고 $k \le n$이며, $k = n$이면 $C = F^n$이다. 거꾸로 $C = F^n$이면 $k = n$이다. 체 위의 차원의 (4)에 의해 $k$는 $0$ 이상인 정수이다. 체 위의 생성과 일차독립의 (1)의 (ii)에 의해 벡터공간 $C$의 영벡터는 $0$이므로, 체 위의 차원의 (6)을 벡터공간 $C$에 쓰면 $C = \{0\}$인 것은 정확히 $k = 0$일 때이다.

(iii): (ii)와 [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (3)에 의해 $C$는 유한집합이고 $|C| = q^k$이다.

(iv): $C \ne \{0\}$이면 $0 \in C$이므로 $c \ne 0$인 $c \in C$가 있고, [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 (2)의 (i)에 의해 $|C| \ge 2$이다. 거꾸로 $|C| \ge 2$이면 같은 (i)에 의해 $c \ne c'$인 $c, c' \in C$가 있고, 둘 가운데 하나는 $0$이 아니므로 $C \ne \{0\}$이다. $C \ne \{0\}$인 것과 $k \ge 1$인 것이 같다는 것은 (ii)이다. 블록 부호와 최소 거리의 정의에 의해 $d_{\min}(C)$는 정확히 $|C| \ge 2$일 때 정해진다.

**(2)의 증명.** (i): [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (i), (ii)에 의해 $T_H : F^n \to F^m$은 선형사상이고 $\operatorname{Ker} T_H = \{x \in F^n : Hx = 0\}$이다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 이것은 $F^n$의 부분공간이다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)에 의해 $\operatorname{nullity} T_H + \operatorname{rank} H = n$이므로 $\dim_F \operatorname{Ker} T_H = n - \operatorname{rank} H$이다.

(ii): 체 위의 행렬과 선형사상의 (3)의 (ii)에 의해 $\operatorname{Ran} T_G = \operatorname{span}_F(\mathbf{g}_1, \dots, \mathbf{g}_r)$이고, 체 위의 선형사상과 핵의 (2)에 의해 이것은 $F^n$의 부분공간이다. 체 위의 차원 정리의 (3)에 의해 그 차원은 $\operatorname{rank} T_G = \operatorname{rank} G$이고, 같은 항목의 (4)의 (i)과 체 위의 차원의 (6)에 의해 $\operatorname{rank} G \le \dim_F F^r = r$이다.

(iii): [[matrix-over-a-ring|환 위의 행렬]]의 (3)에 의해 $k$번째 열이 $v_k$인 $G \in M_{n \times r}(F)$가 있고, 여기에 (ii)를 쓴다.

**(3)의 증명.** $0 \in C$이고 $0 \in D$이므로 $0 \in C \cap D$이다. $x, y \in C \cap D$이고 $\alpha \in F$이면 $x + y$와 $\alpha x$는 $C$에도 $D$에도 속하므로 $C \cap D$에 속한다. 따라서 $C \cap D$는 $F^n$의 부분공간이다.

**(4)의 증명.** 체 위의 생성과 일차독립의 (1)의 (iii)에 의해 $\{0\}$과 $F^n$은 부분공간이고, 차원은 (1)의 (ii)에 의해 $0$과 $n$이다.

**(5)의 증명.** [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_p$는 체이고, [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 유한집합이므로 유한체이다.

(가)에서 (나): (1)의 (i)의 증명에서 보았다.

(나)에서 (다): [[subgroup|부분군]]의 (1)에 의해 $0 \in C$이므로 $C \ne \emptyset$이고, 부분군은 연산에 닫혀 있다.

(다)에서 (가): [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (2)에 의해 $F^n$은 유한집합이므로 $(F^n, +)$는 유한군이다. [[subgroup-criteria|부분군 판정법]]의 (4)에 의해 $C$는 $(F^n, +)$의 부분군이고, 부분군의 (1)에 의해 $0 \in C$이다. 이제 $\alpha \in \mathbb{Z}_p$이고 $x \in C$라 하자. 법 n의 정수의 (1)에 의해 $\alpha = [a]$인 정수 $a$가 있고, [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해 $(\mathbb{Z}_p, +)$에서 $[a] = [a \cdot 1] = a \cdot [1]$이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (v)에 의해 $\alpha x = (a \cdot [1])x = a \cdot x$이고, 군의 거듭제곱의 (5)를 부분군 $C$에 쓰면 $a \cdot x \in C$이다. 따라서 $C$는 공집합이 아니고 덧셈과 스칼라배에 닫혀 있으므로, 체 위의 생성과 일차독립의 (1)의 (i)에 의해 $F^n$의 부분공간이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$($p$는 소수)의 원소 $[0], [1], \dots, [p-1]$을 $0, 1, \dots, p - 1$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[여덟 부호어를 갖는 이진 선형 부호]
$F = \mathbb{Z}_2$, $n = 6$에서
$$
\begin{aligned}
C = \{&000000, 001101, 010110, \\
&011011, 100011, 101110, \\
&110101, 111000\}
\end{aligned}
$$
를 봅시다. 세 단어 $100011$, $010110$, $001101$의 일차결합 가운데 계수가 $a, b, c \in \mathbb{Z}_2$인 것은 처음 세 좌표가 $a, b, c$입니다. 그래서 이 여덟 일차결합은 모두 다르고, 그 여덟 개가 정확히 위의 $C$입니다. 따라서 $C$는 (2)의 (iii)에 의해 선형 부호입니다. 또 영벡터를 나타내는 일차결합은 $a = b = c = 0$뿐이므로 세 단어는 일차독립이고, 차원은 $3$이며 $|C| = 2^3 = 8$입니다. (5)에 의해 덧셈에 닫혀 있다는 것만 보아도 선형 부호임을 알 수 있습니다. 예컨대 $001101 + 010110 = 011011 \in C$입니다.
:::

:::example[원소가 셋인 체 위의 차원이 2인 선형 부호]
$F = \mathbb{Z}_3$, $n = 4$에서 두 단어 $g_1 = 1011$, $g_2 = 0112$의 생성
$$
C = \{a g_1 + b g_2 : a, b \in \mathbb{Z}_3\}
$$
은 (2)의 (iii)에 의해 선형 부호입니다. $a g_1 + b g_2 = (a, b, a + b, a + 2b)$의 처음 두 좌표가 $a$, $b$이므로 두 단어는 일차독립이고, 차원은 $2$, 부호어는 $3^2 = 9$개입니다:
$$
\begin{aligned}
C = \{&0000, 0112, 0221, 1011, 1120, \\
&1202, 2022, 2101, 2210\}.
\end{aligned}
$$
:::

:::counterexample[영벡터가 없는 이진 블록 부호]
$F = \mathbb{Z}_2$, $n = 4$에서 블록 부호 $C = \{0110, 1001, 1010, 1100\}$은 선형 부호가 아닙니다. (1)의 (i)에 의해 선형 부호는 영벡터 $0000$을 가져야 하는데 $C$에는 없습니다. 덧셈으로 보아도 $0110 + 1001 = 1111 \notin C$입니다.
:::

:::counterexample[영벡터를 갖지만 덧셈에 닫혀 있지 않은 이진 블록 부호]
$F = \mathbb{Z}_2$, $n = 3$에서 $C = \{000, 111, 110\}$은 영벡터를 갖지만 $111 + 110 = 001 \notin C$이므로 덧셈에 닫혀 있지 않고, 선형 부호가 아닙니다. 또 $|C| = 3$인데 (1)의 (iii)에 의해 이진 선형 부호의 부호어의 개수는 $2$의 거듭제곱이어야 하므로, 이것만으로도 선형 부호가 아님을 알 수 있습니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_5$ 위의 길이 $6$인 선형 부호의 차원이 $2$이면 부호어는 몇 개인가?]
(1)의 (iii)에 의해 $5^2 = 25$개입니다.
:::

:::check[$F$ 위의 길이 $n$인 선형 부호 $C$가 $C \ne \{0\}$이면 최소 거리가 늘 정해지는가?]
네. (1)의 (iv)에 의해 $|C| \ge 2$이므로 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 정의에 의해 $d_{\min}(C)$가 정해집니다. $C = \{0\}$이면 부호어가 하나뿐이어서 최소 거리를 정하지 않습니다.
:::
