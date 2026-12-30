---
title: 유리수 위의 사원수 대수
title_en: Quaternion Algebras over the Rational Numbers
aliases: [유리수 사원수 대수의 분류, 사원수 대수가 분기하는 곳, quaternion algebras over the rationals, ramified places of a quaternion algebra]
kind: theorem
field: ring-theory
msc: ["11R52", "16K20", "11E12"]
level: undergrad
summary: 유리수 위의 사원수 대수는 실수체와 p진수체로 넓혔을 때 나눗셈환으로 남는 곳들의 집합으로 완전히 정해진다. 그런 곳은 언제나 짝수 개이고, 거꾸로 곳을 짝수 개 고르면 꼭 거기에서만 나눗셈환으로 남는 사원수 대수가 있다. 그래서 유리수 위의 사원수 나눗셈대수는 무한히 많다.
requires: [rational-numbers-field, prime-number, p-adic-numbers, quaternion-algebra, matrix-ring-over-a-ring, division-ring, hilbert-symbol, conjugation-and-reduced-norm, isomorphism-of-quaternion-algebras, splitting-criterion-for-quaternion-algebras, quaternion-algebras-over-local-fields, hilbert-product-formula, equivalence-over-rational-numbers, base-change-of-quadratic-forms, diagonalization-of-quadratic-forms, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two, prime-with-prescribed-local-classes, primes-of-form-4x-minus-1, quadratic-residue, number-of-elements-is-unique, base-change-of-an-algebra]
proof: full
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Lemma 7.9, p.85; 7.4절 Classifying invariants over local and global fields, Remark 7.31, p.94, Theorem 7.35, p.95–96; 6.1절 The local-global-principle of Minkowski and Hasse, Theorem 6.2, p.75"
    checked: original
    note: "(2)의 증명에 쓰는 세 가지, 곧 사원수 대수의 동형과 노름 형식의 동치, 국소체에서의 힐베르트 기호와의 대응, 동치의 국소–대역 원리의 출처이다. 이 항목은 셋을 이어 (2)를 얻는다. (1)은 힐베르트 기호의 곱 공식에서, (4)의 구성은 유한 개의 소수에서 종류를 정한 정수가 있다는 이 사이트의 정리에서 따로 증명한다. 출처의 Theorem 7.35 는 수체의 모든 곳에서 이차형식을 정해 두었을 때 그것을 모두 갖는 이차형식이 있을 조건이고, 하세 불변량의 곱이 1 이라는 조건이 이 항목의 짝수 개라는 조건에 해당한다. 출처의 증명은 약한 근사 정리, 힐베르트 기호의 상호법칙, 국소–대역 원리를 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$a, b, a', b'$이 $0$이 아닌 [[rational-numbers-field|유리수]]라 하자. $\operatorname{Quat}_{\mathbb{Q}}(a, b)$와 사원수 대수는 [[quaternion-algebra|체 위의 사원수 대수]]의 것, 스칼라 확대는 [[base-change-of-an-algebra|대수의 스칼라 확대]]의 것, 행렬대수는 [[matrix-ring-over-a-ring|환 위의 행렬환]], 나눗셈환은 [[division-ring|나눗셈환]]의 것이다. 이 항목에서 **곳**은 $\mathbb{R}$이거나, 어떤 [[prime-number|소수]] $p$에 대한 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$이다. 곳 $K$에 대하여 $(a, b)_K$는 [[hilbert-symbol|힐베르트 기호]]이고 유리수를 $K$의 원소로 읽는다. 유한집합 $T$의 원소의 개수는 [[number-of-elements-is-unique|원소의 개수]] $|T|$이다.

**분기하는 곳.** 힐베르트 기호 $(a, b)_K = -1$인 곳 $K$ 전체의 집합을 $\operatorname{Ram}(a, b)$로 쓴다. 그 원소를 $\operatorname{Quat}_{\mathbb{Q}}(a, b)$가 **분기하는**(ramified) 곳이라 한다. [[quaternion-algebras-over-local-fields|실수와 p진수 위의 사원수 대수]]의 (2)의 (i)과 체 위의 사원수 대수의 (5)의 (ii)에 의해 이것은 $\operatorname{Quat}_{\mathbb{Q}}(a, b)$를 $K$로 스칼라 확대한 대수가 나눗셈환인 곳 $K$ 전체의 집합이다.

다음이 성립한다. 동형은 $\mathbb{Q}$-대수의 동형이다.

1. (짝수 개) $\operatorname{Ram}(a, b)$는 유한집합이고 $|\operatorname{Ram}(a, b)|$는 짝수이다.
2. (분류) $\operatorname{Quat}_{\mathbb{Q}}(a, b) \cong \operatorname{Quat}_{\mathbb{Q}}(a', b')$인 것은 정확히 $\operatorname{Ram}(a, b) = \operatorname{Ram}(a', b')$일 때이다. 특히 $\operatorname{Quat}_{\mathbb{Q}}(a, b) \cong M_{2 \times 2}(\mathbb{Q})$인 것은 정확히 $\operatorname{Ram}(a, b) = \emptyset$일 때이고, 그렇지 않으면 $\operatorname{Quat}_{\mathbb{Q}}(a, b)$는 나눗셈환이다.
3. (예)
   - (i) $\operatorname{Ram}(-1, -1) = \{\mathbb{R}, \mathbb{Q}_2\}$이다.
   - (ii) $p$가 소수이고 $p \equiv 3 \pmod 4$이면 $\operatorname{Ram}(-1, -p) = \{\mathbb{R}, \mathbb{Q}_p\}$이다.
   - (iii) $n$이 자연수이면, 어느 둘도 동형이 아닌 $\mathbb{Q}$ 위의 사원수 대수 $n$개로서 모두 나눗셈환인 것이 있다.
4. (모든 짝수 개의 집합) $T$가 곳을 원소로 하는 유한집합이고 $|T|$가 짝수이면, $\operatorname{Ram}(a, b) = T$인 $0$이 아닌 정수 $a$, $b$가 있다. 따라서 $\operatorname{Quat}_{\mathbb{Q}}(a, b)$를 $\operatorname{Ram}(a, b)$로 보내면, $\mathbb{Q}$ 위의 사원수 대수를 동형인 것끼리 묶은 것과 원소가 짝수 개인 곳의 유한집합이 하나씩 대응한다.
:::

:::english
Let $a, b, a', b'$ be nonzero rational numbers. The algebra $\operatorname{Quat}_{\mathbb{Q}}(a, b)$ and quaternion algebras are those of the entry on quaternion algebras over a field; base change, matrix algebras and division rings are those of the corresponding entries. In this entry a **place** is $\mathbb{R}$ or the field $\mathbb{Q}_p$ of $p$-adic numbers for some prime $p$. For a place $K$, $(a, b)_K$ is the Hilbert symbol, where rational numbers are read as elements of $K$. The number of elements of a finite set $T$ is $|T|$.

**Ramified places.** The set of all places $K$ for which the Hilbert symbol $(a, b)_K$ is $-1$ is denoted by $\operatorname{Ram}(a, b)$. Its elements are called the places where $\operatorname{Quat}_{\mathbb{Q}}(a, b)$ is **ramified**. By (2)(i) of the entry on quaternion algebras over the real and $p$-adic numbers and (5)(ii) of the entry on quaternion algebras over a field, this is the set of all places $K$ such that the base change of $\operatorname{Quat}_{\mathbb{Q}}(a, b)$ to $K$ is a division ring.

The following hold. Isomorphisms are isomorphisms of $\mathbb{Q}$-algebras.

1. (An even number) $\operatorname{Ram}(a, b)$ is a finite set and $|\operatorname{Ram}(a, b)|$ is even.
2. (Classification) $\operatorname{Quat}_{\mathbb{Q}}(a, b) \cong \operatorname{Quat}_{\mathbb{Q}}(a', b')$ exactly when $\operatorname{Ram}(a, b) = \operatorname{Ram}(a', b')$. In particular, $\operatorname{Quat}_{\mathbb{Q}}(a, b) \cong M_{2 \times 2}(\mathbb{Q})$ exactly when $\operatorname{Ram}(a, b) = \emptyset$, and otherwise $\operatorname{Quat}_{\mathbb{Q}}(a, b)$ is a division ring.
3. (Examples)
   - (i) $\operatorname{Ram}(-1, -1) = \{\mathbb{R}, \mathbb{Q}_2\}$.
   - (ii) If $p$ is a prime with $p \equiv 3 \pmod 4$, then $\operatorname{Ram}(-1, -p) = \{\mathbb{R}, \mathbb{Q}_p\}$.
   - (iii) For every natural number $n$ there are $n$ quaternion algebras over $\mathbb{Q}$, no two of them isomorphic, all of which are division rings.
4. (Every set with an even number of elements) If $T$ is a finite set of places and $|T|$ is even, there are nonzero integers $a$, $b$ with $\operatorname{Ram}(a, b) = T$. Hence sending $\operatorname{Quat}_{\mathbb{Q}}(a, b)$ to $\operatorname{Ram}(a, b)$ gives a one-to-one correspondence between quaternion algebras over $\mathbb{Q}$ up to isomorphism and finite sets of places with an even number of elements.
:::

## 직관

유리수 위의 사원수 대수를 직접 비교하기는 어렵습니다. 계수를 바꾸어도 같은 대수가 나오는 일이 많고, 같은지 보려면 유리수 해를 찾아야 하기 때문입니다. 대신 체를 $\mathbb{R}$과 $\mathbb{Q}_2, \mathbb{Q}_3, \mathbb{Q}_5, \dots$로 하나씩 넓혀 봅니다. 넓힌 곳마다 답은 "행렬대수"나 "나눗셈환" 둘뿐이므로, 대수 하나가 곳마다 하나씩 꺼지거나 켜지는 전구의 열이 됩니다. (2)는 이 전구만 보고 대수를 되찾을 수 있다고 합니다.

켜진 전구는 유한 개이고 개수는 짝수입니다. 이것은 힐베르트 기호의 곱 공식을 읽은 것입니다. 그래서 전구 하나만 켜진 대수는 없습니다. 해밀턴의 사원수를 유리수 계수로 줄인 $\operatorname{Quat}_{\mathbb{Q}}(-1, -1)$이 실수에서 나눗셈환이면 어떤 소수에서도 나눗셈환이어야 하고, 그 소수는 $2$입니다. (4)는 짝수 개라는 것 말고는 제한이 없다고 합니다.

켜진 전구의 곳을 "분기하는 곳"이라 부릅니다. 소수가 수체에서 분기한다고 할 때와 같은 낱말이지만, 여기서는 사원수 대수를 그 곳으로 확대한 것이 나눗셈환이라는 뜻입니다.

## 증명

:::idea
(2)는 노름 형식의 동치로 옮긴 다음, 이차형식의 동치를 곳마다 확인하면 된다는 국소–대역 원리를 쓴다. (4)는 $a$와 $b$를 차례로 고른다. $T$의 소수에서는 기호가 $-1$이 되고 나머지 정해 둔 소수에서는 $b$가 제곱이 되게 하면, 마지막으로 끼어든 소수 하나의 기호는 짝수 개라는 (1)이 정해 준다.
:::

:::hint
(3)의 (ii)에서 $\mathbb{Q}_2$의 기호는 $-p \equiv 1 \pmod 4$라는 것으로 정해진다.
:::

:::hint
(4)에서 $a = \pm\ell$을 먼저 고른다. $T$의 홀수인 소수 $p$에서는 $a$가 이차비잉여와 같은 종류이고 $b$가 $p$와 같은 종류이면 기호가 $-1$이다.
:::

:::hint
$b$를 고를 때 소수 $\ell$에서도 $b$가 제곱이 되게 한다. 그러면 기호를 모르는 소수가 하나만 남는다.
:::

:::proof
**1의 증명.** [[hilbert-product-formula|힐베르트 기호의 곱 공식]]의 (2)와 (4)이다.

**2의 증명.** $\operatorname{Quat}_{\mathbb{Q}}(a, b)$의 [[conjugation-and-reduced-norm|노름 형식]]과 동치인 [[diagonalization-of-quadratic-forms|대각형]]을 $q = \mathsf{q}[1, -a, -b, ab]$라 하고 $q' = \mathsf{q}[1, -a', -b', a'b']$이라 하자. 곳 $K$에 대하여, [[base-change-of-quadratic-forms|이차형식을 다른 체로 옮기기]]의 (5)에 따라 $K$로 옮긴 $q_K$, $q'_K$은 같은 항목의 (3)에 의해 계수를 $K$에서 읽은 대각형이다. 다음 다섯 조건은 서로 동치이다.

- (가) $\operatorname{Quat}_{\mathbb{Q}}(a, b) \cong \operatorname{Quat}_{\mathbb{Q}}(a', b')$이다.
- (나) $q$와 $q'$은 $\mathbb{Q}$ 위에서 동치이다.
- (다) 모든 곳 $K$에서 $q_K$와 $q'_K$은 동치이다.
- (라) 모든 곳 $K$에서 $\operatorname{Quat}_K(a, b) \cong \operatorname{Quat}_K(a', b')$이다.
- (마) 모든 곳 $K$에서 $(a, b)_K = (a', b')_K$이다.

(가)와 (나), (다)와 (라)는 [[isomorphism-of-quaternion-algebras|사원수 대수의 동형과 이차형식의 동치]]의 (1)을 $\mathbb{Q}$와 $K$에 쓴 것이고, (나)와 (다)는 [[equivalence-over-rational-numbers|유리수 위의 동치의 국소–대역 원리]]의 (1), (라)와 (마)는 실수와 p진수 위의 사원수 대수의 (2)의 (ii)이다. 힐베르트 기호의 값은 $1$이거나 $-1$이므로 (마)는 $\operatorname{Ram}(a, b) = \operatorname{Ram}(a', b')$과 같다.

체 위의 사원수 대수의 (4)의 (iii)에 의해 $M_{2 \times 2}(\mathbb{Q}) \cong \operatorname{Quat}_{\mathbb{Q}}(1, 1)$이고, 힐베르트 기호의 (2)의 (i)에 의해 $\operatorname{Ram}(1, 1) = \emptyset$이다. 따라서 둘째 문장의 앞부분이 나온다. 행렬대수와 동형이 아니면 [[splitting-criterion-for-quaternion-algebras|사원수 대수가 행렬대수일 조건]]의 (2)에 의해 나눗셈환이다.

**3의 증명.** $p$가 $1$이거나 $p \equiv 3 \pmod 4$인 소수라 하자. $-1$과 $-p$는 음수이므로 힐베르트 기호의 (7)에 의해 $(-1, -p)_{\mathbb{R}} = -1$이다. $r$이 홀수인 소수이고 $r \ne p$이면 $-1$과 $-p$에서 $r$의 지수가 $0$이므로 [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (4)에 의해 $(-1, -p)_r = 1$이다.

(i) $p = 1$로 두면 남은 곳은 $\mathbb{Q}_2$이다. $-1 \equiv 3 \pmod 4$이므로 [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (2)에 의해 $(-1, -1)_2 = -1$이다.

(ii) 남은 곳은 $\mathbb{Q}_2$와 $\mathbb{Q}_p$이다. $-p \equiv 1 \pmod 4$이므로 같은 (2)에 의해 $(-1, -p)_2 = 1$이다. 힐베르트 기호의 (1)과 홀수인 소수의 힐베르트 기호의 (3)의 (ii), (iii)에 의해
$$
\begin{aligned}
(-1, -p)_p &= (p \cdot (-1), -1)_p \\
&= \lambda_p(-1) = -1
\end{aligned}
$$
이다.

(iii) $p_1 = 3$에서 시작하여 [[primes-of-form-4x-minus-1|4x − 1 꼴의 소수]]를 되풀이해 쓰면 $4$로 나눈 나머지가 $3$이고 서로 다른 소수 $p_1, \dots, p_n$이 있다. (ii)에 의해 집합 $\operatorname{Ram}(-1, -p_1), \dots, \operatorname{Ram}(-1, -p_n)$은 서로 다르고 비어 있지 않다. (2)에 의해 $\operatorname{Quat}_{\mathbb{Q}}(-1, -p_1), \dots, \operatorname{Quat}_{\mathbb{Q}}(-1, -p_n)$은 나눗셈환이고 어느 둘도 동형이 아니다.

**4의 증명.** $T = \emptyset$이면 $a = b = 1$이 그렇다. $T \ne \emptyset$이라 하자. $\mathbb{R} \in T$이면 $\sigma = -1$, 아니면 $\sigma = 1$로 두고, $\mathbb{Q}_p \in T$인 소수 $p$ 전체의 집합을 $T'$이라 하자. $p_1 = 2$이고, $p_1, \dots, p_s$가 $2$와 $T'$의 모든 원소를 한 번씩 늘어놓은 서로 다른 소수의 열이라 하자. "같은 종류"와 $\varepsilon_p$는 [[prime-with-prescribed-local-classes|유한 개의 소수에서 종류를 정한 정수]]의 것이다. $x$와 $x'$이 $\mathbb{Q}_p$에서 같은 종류이면 $x' = xy^2$인 $y$가 있으므로, 힐베르트 기호의 (1)에 의해 기호를 구할 때 $x$를 $x'$으로 바꾸어도 된다.

**$a$를 고르기.** $i \ge 2$이면 $e_i = \varepsilon_{p_i}$로 둔다. $e_1$은 $2 \in T'$이면 $5$, 아니면 $1$로 둔다. [[quadratic-residue|이차비잉여]]는 $p_i$로 나누어떨어지지 않으므로 모든 $i$에서 $e_i$의 $p_i$의 지수는 $0$이다. 유한 개의 소수에서 종류를 정한 정수의 (2)에 의해 $p_1, \dots, p_s$ 어느 것과도 다른 소수 $\ell$이 있어 $a = \sigma\ell$이 모든 $i$에서 $e_i$와 $\mathbb{Q}_{p_i}$에서 같은 종류이다.

**$b$를 고르기.** 서로 다른 소수의 열 $p_1, \dots, p_s, \ell$에 같은 정리를 쓴다. $p_i \in T'$이면 목표를 $p_i$로, $p_i \notin T'$이면(이때 $p_i = 2$이다) $1$로, $\ell$에서의 목표도 $1$로 둔다. 그러면 이 열의 어느 소수와도 다른 소수 $\ell'$이 있어
$$
b = \sigma\,\Bigl(\prod_{p \in T'} p\Bigr)\,\ell'
$$
이 열의 소수마다 목표와 같은 종류이다. $T'$이 공집합이면 가운데의 곱은 $1$이다.

**기호를 구하기.** 유한 개의 소수에서 종류를 정한 정수의 (3)에 의해 $a$와 $b$의 부호는 $\sigma$의 부호이고, $p_1, \dots, p_s, \ell, \ell'$ 어느 것과도 다른 소수 $p$에 대하여 $a$와 $b$에서 $p$의 지수는 $0$이다. 곳 $K$를 다음과 같이 나눈다.

- $K = \mathbb{R}$일 때. 힐베르트 기호의 (7)에 의해 $(a, b)_{\mathbb{R}} = -1$인 것은 정확히 $\sigma = -1$일 때, 곧 $\mathbb{R} \in T$일 때이다.
- $K = \mathbb{Q}_p$이고 $p \in T'$이 홀수일 때. $(a, b)_p = (\varepsilon_p, p)_p$이고, 홀수인 소수의 힐베르트 기호의 (3)의 (ii)와 (1)의 (iii)에 의해 이것은 $\lambda_p(\varepsilon_p) = -1$이다.
- $K = \mathbb{Q}_2$이고 $2 \in T'$일 때. $(a, b)_2 = (5, 2)_2$이고, 소수 2 의 힐베르트 기호의 (3)과 (1)의 (ii)에 의해 이것은 $\lambda_8(5) = -1$이다.
- $K = \mathbb{Q}_2$이고 $2 \notin T'$일 때. $b$는 $\mathbb{Q}_2$에서 제곱이므로 힐베르트 기호의 (1)과 (2)의 (i)에 의해 $(a, b)_2 = 1$이다.
- $K = \mathbb{Q}_\ell$일 때. $b$는 $\mathbb{Q}_\ell$에서 제곱이므로 $(a, b)_\ell = 1$이다.
- $K = \mathbb{Q}_p$이고 $p$가 $p_1, \dots, p_s, \ell, \ell'$ 어느 것과도 다를 때. $p$는 홀수이고 $a$와 $b$에서 $p$의 지수가 $0$이므로 홀수인 소수의 힐베르트 기호의 (4)에 의해 $(a, b)_p = 1$이다.

남은 곳은 $\mathbb{Q}_{\ell'}$ 하나이고 $\ell' \notin T'$이다. 따라서 $\operatorname{Ram}(a, b)$는 $T$이거나 $T$에 $\mathbb{Q}_{\ell'}$을 더한 집합이다. 뒤의 것은 원소가 $|T| + 1$개, 곧 홀수 개이므로 (1)에 어긋난다. 그러므로 $\operatorname{Ram}(a, b) = T$이다.

마지막 문장을 보이자. $\mathbb{Q}$ 위의 사원수 대수는 어떤 $\operatorname{Quat}_{\mathbb{Q}}(a, b)$와 동형이고, (2)에 의해 동형인 대수에는 같은 집합이, 동형이 아닌 대수에는 다른 집합이 대응한다. (1)에 의해 그 집합은 원소가 짝수 개인 유한집합이고, 앞의 결과에 의해 그런 집합이 모두 나온다.
:::

## 예시와 반례

:::example[$\operatorname{Quat}_{\mathbb{Q}}(2, 5)$가 분기하는 곳]
$2 > 0$이므로 $\mathbb{R}$에서 기호는 $1$입니다. $2$와 $5$가 아닌 소수에서도 기호는 $1$입니다. $\mathbb{Q}_5$에서는 $2$가 법 $5$의 이차비잉여이므로 $(2, 5)_5 = -1$이고, $\mathbb{Q}_2$에서도 $(2, 5)_2 = \lambda_8(5) = -1$입니다. 따라서 $\operatorname{Ram}(2, 5) = \{\mathbb{Q}_2, \mathbb{Q}_5\}$입니다. 이 대수는 나눗셈환이지만 실수로 확대하면 $M_{2 \times 2}(\mathbb{R})$와 동형이 됩니다.
:::

:::example[(4)의 구성을 따라가기]
$T = \{\mathbb{Q}_3, \mathbb{Q}_5\}$라 하겠습니다. $\sigma = 1$이고 $\varepsilon_3 = \varepsilon_5 = 2$입니다. $a = \ell$은 $\ell \equiv 1 \pmod 8$, $\ell \equiv 2 \pmod 3$, $\ell \equiv 2 \pmod 5$이면 되고, $\ell = 17$이 그렇습니다. $b = 15\ell'$은 $\mathbb{Q}_2$와 $\mathbb{Q}_{17}$에서 제곱, $\mathbb{Q}_3$에서 $3$과, $\mathbb{Q}_5$에서 $5$와 같은 종류여야 합니다. $\ell' = 47$이면
$$
\begin{aligned}
705 &= 8 \cdot 88 + 1, \\
705 &\equiv 8 \equiv 5^2 \pmod{17}, \\
705/3 &= 235 \equiv 1 \pmod 3, \\
705/5 &= 141 \equiv 1 \pmod 5
\end{aligned}
$$
이므로 모두 만족합니다. 그래서 $\operatorname{Ram}(17, 705) = \{\mathbb{Q}_3, \mathbb{Q}_5\}$입니다. 더 작은 답도 있습니다. $\operatorname{Ram}(3, 5)$도 $\{\mathbb{Q}_3, \mathbb{Q}_5\}$이므로 (2)에 의해 $\operatorname{Quat}_{\mathbb{Q}}(17, 705) \cong \operatorname{Quat}_{\mathbb{Q}}(3, 5)$입니다.
:::

:::counterexample[$p \equiv 1 \pmod 4$이면 (3)의 (ii)와 다르다]
$p = 5$이면 $-1$은 법 $5$에서 $2^2$과 합동이므로 $(-1, -5)_5 = 1$입니다. $-5 \equiv 3 \pmod 4$이므로 $(-1, -5)_2 = -1$입니다. 따라서 $\operatorname{Ram}(-1, -5) = \{\mathbb{R}, \mathbb{Q}_2\}$이고, (2)에 의해 $\operatorname{Quat}_{\mathbb{Q}}(-1, -5)$는 $\operatorname{Quat}_{\mathbb{Q}}(-1, -1)$과 동형입니다. 이것은 $5 = 1^2 + 2^2$에서도 나옵니다.
:::

:::counterexample[한 곳에서만 나눗셈환인 사원수 대수는 없다]
$\mathbb{R}$에서만 분기하는 사원수 대수가 있다면 $\operatorname{Ram}(a, b)$의 원소가 하나이므로 (1)에 어긋납니다. 그래서 $a$와 $b$가 음수인 유리수이면, $\operatorname{Quat}_{\mathbb{Q}}(a, b)$를 $\mathbb{Q}_p$로 확대한 것이 나눗셈환인 소수 $p$가 언제나 있습니다.
:::

## 확인 질문

:::check[$\operatorname{Quat}_{\mathbb{Q}}(-1, -1)$과 $\operatorname{Quat}_{\mathbb{Q}}(-1, -2)$는 왜 동형인가?]
$\mathbb{R}$에서 두 기호는 모두 $-1$이고, 홀수인 소수에서는 모두 $1$입니다. (1)에 의해 $-1$인 곳은 짝수 개이므로 $\mathbb{Q}_2$의 기호도 둘 다 $-1$입니다. 두 집합이 $\{\mathbb{R}, \mathbb{Q}_2\}$로 같으므로 (2)에 의해 동형입니다.
:::

:::check[$\{\mathbb{R}, \mathbb{Q}_2, \mathbb{Q}_3\}$은 어떤 $\operatorname{Ram}(a, b)$인가?]
그런 $a$, $b$는 없습니다. 원소가 셋, 곧 홀수 개이기 때문입니다.
:::
