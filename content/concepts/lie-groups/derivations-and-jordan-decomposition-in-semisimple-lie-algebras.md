---
title: 반단순 리 대수의 미분과 조르당 분해
title_en: Derivations and Jordan Decomposition in Semisimple Lie Algebras
aliases: [추상 조르당 분해, ad-대각화 가능 원소, ad-멱영 원소, 반단순 리 대수의 내부 미분, abstract Jordan decomposition, inner derivations of a semisimple Lie algebra, ad-diagonalizable element, ad-nilpotent element]
kind: theorem
field: lie-groups
msc: ["17B20", "17B40", "17B05"]
level: undergrad
summary: 유한차원 복소 반단순 리 대수의 미분은 모두 내부 미분이다. 그 결과로 모든 원소는 딸림 표현의 값이 대각화 가능한 원소와 멱영사상인 원소의, 서로 괄호가 0 인 합으로 한 가지로만 쓰인다.
requires: [dimension-over-a-field, bilinear-map-over-a-field, dual-space, trace-of-linear-map-over-a-field, lie-algebra, derivation-of-a-lie-algebra, homomorphism-theorems-for-lie-algebras, radical-of-a-lie-algebra, common-kernel-of-nilpotent-maps, commuting-diagonalizable-maps-over-c, jordan-chevalley-decomposition-over-c, invariant-forms-and-the-killing-form, semisimple-iff-killing-form-nondegenerate]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "17절 Proofs of the Cartan criteria, properties of semisimple Lie algebras, 17.3 Properties of semisimple Lie algebras, Proposition 17.9 와 그 증명, p.89; 19절 Structure of semisimple Lie algebras, I, 19.1 Semisimple elements, Lemma 19.1, p.93–94, Definition 19.2 와 그 뒤의 글, Proposition 19.3 과 그 증명, p.94"
    checked: original
    note: "출처 Proposition 17.9 가 (1)이고, 출처는 미분 전체의 리 대수 위에 대각합으로 형식을 주고 내부 미분 전체의 직교여공간을 본다. 이 항목은 킬링 형식으로 범함수를 나타내는 원소를 직접 잡는다. (2)와 (3)은 출처 Proposition 19.3 과 그 증명의 길을 따른다. 출처는 Definition 19.2 에서 이 원소들을 semisimple, nilpotent 라 부르고, 이 항목은 리 대수가 반단순이거나 멱영이라는 말과 섞이지 않도록 다른 이름을 쓴다. Proposition 19.3 의 끝 문장이 (4)의 (i)의 앞부분이고, Definition 19.2 뒤의 글이 (4)의 (ii)의 마지막 문장이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]라 하자. 딸림 표현 $\operatorname{ad}$와 $L(L, L)$의 리 괄호는 그 항목의 것이다. 미분, $\operatorname{Der}(L)$, 내부 미분은 [[derivation-of-a-lie-algebra|리 대수의 미분]], 반단순은 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]], 대각화 가능($\{0_L\}$ 위의 사상을 포함한다)은 [[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]], 멱영사상은 [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]], 대각화 가능 부분과 멱영 부분은 [[jordan-chevalley-decomposition-over-c|조르당–슈발레 분해]]의 것이다.

$x \in L$이 **ad-대각화 가능**(ad-diagonalizable)인 것은 정확히 $\operatorname{ad}(x)$가 대각화 가능일 때이고, **ad-멱영**(ad-nilpotent)인 것은 정확히 $\operatorname{ad}(x)$가 멱영사상일 때이다.

1. (미분) $L$이 반단순이면 $L$의 모든 미분은 내부 미분이다. 더 자세히, $D \in \operatorname{Der}(L)$이면 $D = \operatorname{ad}(d)$인 $d \in L$이 정확히 하나 있다. 따라서 $\operatorname{ad} : L \to \operatorname{Der}(L)$은 리 대수의 동형사상이다.
2. (미분의 두 부분) $D \in \operatorname{Der}(L)$이면 $D$의 대각화 가능 부분과 멱영 부분도 $L$의 미분이다. $L$이 반단순이 아니어도 된다.
3. (추상 조르당 분해) $L$이 반단순이고 $x \in L$이면, 다음을 모두 만족하는 $x_s, x_n \in L$이 정확히 한 쌍 있다.
   $$
   \begin{aligned}
   &x = x_s + x_n, \quad [x_s, x_n] = 0_L, \\
   &x_s\text{는 ad-대각화 가능}, \\
   &x_n\text{은 ad-멱영}
   \end{aligned}
   $$
   이때 $\operatorname{ad}(x_s)$와 $\operatorname{ad}(x_n)$은 $\operatorname{ad}(x)$의 대각화 가능 부분과 멱영 부분이다. $x = x_s + x_n$을 $x$의 **추상 조르당 분해**(abstract Jordan decomposition)라 한다.
4. (성질) $L$이 반단순이고 $x, y \in L$이라 하자.
   - (i) $[x, y] = 0_L$이면 $[x_s, y] = [x_n, y] = 0_L$이다. 더 일반적으로, $A \subseteq B$가 $L$의 부분공간이고 모든 $z \in B$에서 $[x, z] \in A$이면 모든 $z \in B$에서 $[x_s, z], [x_n, z] \in A$이다.
   - (ii) $x$가 ad-대각화 가능인 것은 정확히 $x_n = 0_L$일 때이고, ad-멱영인 것은 정확히 $x_s = 0_L$일 때이다. 둘 다이면 $x = 0_L$이다.
   - (iii) $[x, y] = 0_L$이면 $(x + y)_s = x_s + y_s$이고 $(x + y)_n = x_n + y_n$이다.
   - (iv) $L'$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수이고 $\varphi : L \to L'$이 전사인 리 대수 준동형이면 $\varphi(x)_s = \varphi(x_s)$이고 $\varphi(x)_n = \varphi(x_n)$이다.
:::

:::english
Let $L$ be a finite-dimensional Lie algebra over $\mathbb{C}$. An element $x \in L$ is **ad-diagonalizable** if $\operatorname{ad}(x)$ is diagonalizable, and **ad-nilpotent** if $\operatorname{ad}(x)$ is a nilpotent map.

1. (Derivations) If $L$ is semisimple, every derivation of $L$ is inner. More precisely, for each $D \in \operatorname{Der}(L)$ there is exactly one $d \in L$ with $D = \operatorname{ad}(d)$. Hence $\operatorname{ad} : L \to \operatorname{Der}(L)$ is an isomorphism of Lie algebras.
2. (The two parts of a derivation) If $D \in \operatorname{Der}(L)$, then the diagonalizable and nilpotent parts of $D$ are also derivations of $L$. Here $L$ need not be semisimple.
3. (Abstract Jordan decomposition) If $L$ is semisimple and $x \in L$, there is exactly one pair $x_s, x_n \in L$ such that $x = x_s + x_n$, $[x_s, x_n] = 0_L$, $x_s$ is ad-diagonalizable and $x_n$ is ad-nilpotent. Then $\operatorname{ad}(x_s)$ and $\operatorname{ad}(x_n)$ are the diagonalizable and nilpotent parts of $\operatorname{ad}(x)$. The expression $x = x_s + x_n$ is called the **abstract Jordan decomposition** of $x$.
4. (Properties) Let $L$ be semisimple and $x, y \in L$.
   - (i) If $[x, y] = 0_L$, then $[x_s, y] = [x_n, y] = 0_L$. More generally, if $A \subseteq B$ are subspaces of $L$ and $[x, z] \in A$ for all $z \in B$, then $[x_s, z], [x_n, z] \in A$ for all $z \in B$.
   - (ii) $x$ is ad-diagonalizable if and only if $x_n = 0_L$, and ad-nilpotent if and only if $x_s = 0_L$. If $x$ is both, then $x = 0_L$.
   - (iii) If $[x, y] = 0_L$, then $(x + y)_s = x_s + y_s$ and $(x + y)_n = x_n + y_n$.
   - (iv) If $L'$ is a finite-dimensional semisimple Lie algebra over $\mathbb{C}$ and $\varphi : L \to L'$ is a surjective Lie algebra homomorphism, then $\varphi(x)_s = \varphi(x_s)$ and $\varphi(x)_n = \varphi(x_n)$.
:::

## 직관

행렬이라면 대각화 가능한 부분과 멱영인 부분으로 나눌 수 있습니다. 추상적인 리 대수의 원소 $x$는 행렬이 아니므로 그대로는 나눌 수 없고, $\operatorname{ad}(x)$를 나누어 $S + N$으로 써야 합니다. 문제는 $S$와 $N$이 $L$ 위의 선형사상일 뿐, $L$의 원소에서 온 것이라는 보장이 없다는 점입니다.

이 틈을 메우는 것이 미분입니다. $S$는 $\operatorname{ad}(x)$의 일반화된 고유공간에서 고윳값을 곱하는 사상인데, 고윳값이 $\lambda$인 조각과 $\mu$인 조각의 괄호는 고윳값이 $\lambda + \mu$인 조각에 들어갑니다. 그래서 $S$는 곱의 미분법을 만족합니다. 그리고 반단순 리 대수에서는 모든 미분이 원소에서 옵니다.

모든 미분이 원소에서 온다는 것은 킬링 형식이 비퇴화라는 데서 나옵니다. $D$가 $\operatorname{ad}(d)$라면 $\operatorname{tr}(D \circ \operatorname{ad}(y))$는 $\operatorname{Kil}(d, y)$여야 합니다. 거꾸로 이 식으로 $d$를 찾고, 그 $d$가 정말 $D$를 준다는 것을 확인합니다.

이름에 "ad-"를 붙이는 까닭은 $L$이 행렬의 리 대수일 때 "$x$가 대각화 가능"과 "$\operatorname{ad}(x)$가 대각화 가능"이 처음부터 같은 말은 아니기 때문입니다. 예컨대 $\mathfrak{gl}_n(\mathbb{C})$에서 스칼라행렬 $I_n$은 멱영이 아니지만 $\operatorname{ad}(I_n) = o$는 멱영사상입니다.

## 증명

:::idea
(1)은 $y$를 $\operatorname{tr}(D \circ \operatorname{ad}(y))$로 보내는 범함수를 킬링 형식으로 나타내는 $d$를 잡고 $D - \operatorname{ad}(d) = o$를 보인다. (3)은 $\operatorname{ad}(x)$의 두 부분이 미분임을 보인 뒤 (1)을 쓴다.
:::

:::hint
$E = D - \operatorname{ad}(d)$이면 $\operatorname{Kil}(Ex, y) = \operatorname{tr}([E, \operatorname{ad}(x)] \circ \operatorname{ad}(y))$이다. 괄호를 옆으로 옮긴다.
:::

:::hint
(2)에서는 일반화된 고유공간 두 개에서 원소를 하나씩 골라 괄호가 어디에 드는지 본다.
:::

:::proof
"분해의 (n)"은 [[jordan-chevalley-decomposition-over-c|조르당–슈발레 분해]], "미분의 (n)"은 [[derivation-of-a-lie-algebra|리 대수의 미분]]의 (n)이다. $L$이 반단순이면 $\operatorname{ad}$는 단사이고([[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]]의 (3)) $\operatorname{Kil}_L$은 비퇴화이다([[semisimple-iff-killing-form-nondegenerate|반단순성의 카르탕 판정법]]의 (1)).

**1의 증명.** $D \in \operatorname{Der}(L)$이라 하자. $y \in L$에서의 값이 $\operatorname{tr}(D \circ \operatorname{ad}(y))$인 함수는 $L$ 위의 [[dual-space|선형 범함수]]이다. [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 (1)의 (iii)에 의해 모든 $y \in L$에서
$$
\begin{aligned}
\operatorname{tr}(D \circ \operatorname{ad}(y)) &= \operatorname{Kil}_L(d, y) \\
&= \operatorname{tr}(\operatorname{ad}(d) \circ \operatorname{ad}(y))
\end{aligned}
$$
인 $d \in L$이 있다. $E = D - \operatorname{ad}(d)$라 하자. 미분의 (1)의 (i)과 (2)의 (i)에 의해 $E$는 미분이고, 모든 $y \in L$에서 $\operatorname{tr}(E \circ \operatorname{ad}(y)) = 0$이다.

$P, Q, R \in L(L, L)$이면 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (ii)에 의해 $\operatorname{tr}(QPR) = \operatorname{tr}(PRQ)$이므로
$$
\begin{aligned}
\operatorname{tr}([P, Q]R) &= \operatorname{tr}(PQR) - \operatorname{tr}(QPR) \\
&= \operatorname{tr}(PQR) - \operatorname{tr}(PRQ) \\
&= \operatorname{tr}(P[Q, R])
\end{aligned}
$$
이다(합성 기호를 생략했다). $x, y \in L$이면 미분의 (2)의 (ii)에 의해 $\operatorname{ad}(Ex) = [E, \operatorname{ad}(x)]$이므로
$$
\begin{aligned}
\operatorname{Kil}_L(Ex, y) &= \operatorname{tr}([E, \operatorname{ad}(x)]\operatorname{ad}(y)) \\
&= \operatorname{tr}(E\,[\operatorname{ad}(x), \operatorname{ad}(y)]) \\
&= \operatorname{tr}(E \operatorname{ad}([x, y])) = 0
\end{aligned}
$$
이다. $\operatorname{Kil}_L$이 비퇴화이므로 모든 $x$에서 $Ex = 0_L$이다. 곧 $D = \operatorname{ad}(d)$이다. $\operatorname{ad}$가 단사이므로 $d$는 하나뿐이고, $\operatorname{ad} : L \to \operatorname{Der}(L)$은 전단사인 리 대수 준동형이다.

**2의 증명.** $D$의 대각화 가능 부분을 $S$라 하자. $D$의 고윳값을 겹치지 않게 늘어놓은 열이 $\lambda_1, \dots, \lambda_r$이고 $L_j = G_{\lambda_j}(D)$라 하면 $L$은 $L_1, \dots, L_r$의 내부 직합이고 $L_j$ 위에서 $S$는 $\lambda_j$를 곱한다(분해의 (3)). $u \in L_j$, $v \in L_k$라 하자. 미분의 (4)의 (iii)에 의해 $\bigl(D - (\lambda_j + \lambda_k)i_L\bigr)^p [u, v] = 0_L$인 자연수 $p$가 있으므로, 분해의 (3)의 (ii)에 의해
$$
\begin{aligned}
S[u, v] &= (\lambda_j + \lambda_k)[u, v] \\
&= [Su, v] + [u, Sv]
\end{aligned}
$$
이다. $\lambda_j + \lambda_k$가 고윳값이 아니면 $[u, v] = 0_L$이고 이 등식은 그대로 맞다. 양쪽은 $u$와 $v$에 관하여 [[bilinear-map-over-a-field|쌍선형]]이고 $L_j$들의 합이 $L$이므로 모든 $u, v \in L$에서 $S[u, v] = [Su, v] + [u, Sv]$이다. 곧 $S$는 미분이고, 멱영 부분 $D - S$도 미분이다(미분의 (1)의 (i)).

**3의 증명.** $\operatorname{ad}(x)$는 미분이므로 (2)에 의해 그 대각화 가능 부분 $S$와 멱영 부분 $N$도 미분이다. (1)에 의해 $S = \operatorname{ad}(x_s)$인 $x_s \in L$이 있다. $x_n = x - x_s$라 하면 $\operatorname{ad}(x_n) = \operatorname{ad}(x) - S = N$이다. 따라서 $x_s$는 ad-대각화 가능이고 $x_n$은 ad-멱영이며, $\operatorname{ad}([x_s, x_n]) = [S, N] = o$이고 $\operatorname{ad}$가 단사이므로 $[x_s, x_n] = 0_L$이다.

$x = a + c$가 네 조건을 만족한다고 하자($a$는 ad-대각화 가능, $c$는 ad-멱영, $[a, c] = 0_L$). $\operatorname{ad}(x) = \operatorname{ad}(a) + \operatorname{ad}(c)$이고 $[\operatorname{ad}(a), \operatorname{ad}(c)] = \operatorname{ad}([a, c]) = o$이므로, 분해의 (1)의 유일성에 의해 $\operatorname{ad}(a) = S$이고 $\operatorname{ad}(c) = N$이다. $\operatorname{ad}$가 단사이므로 $a = x_s$, $c = x_n$이다.

**4의 증명.** (i) 둘째 문장은 분해의 (2)의 (ii)를 $\operatorname{ad}(x)$에 쓴 것이다. $B = \operatorname{span}_{\mathbb{C}}(y)$, $A = \{0_L\}$로 두면 첫째 문장이다.

(ii) $x$가 ad-대각화 가능이면 $x = x + 0_L$이 (3)의 조건을 만족하므로 $x_n = 0_L$이고, 거꾸로 $x_n = 0_L$이면 $x = x_s$이다. ad-멱영에 대해서도 $x = 0_L + x$로 같게 한다. 둘 다이면 $x = x_s + x_n = 0_L$이다.

(iii) $[x, y] = 0_L$이면 (i)에 의해 $[x_s, y] = [x_n, y] = 0_L$이고, 다시 (i)을 $y$에 쓰면 $x_s$, $x_n$은 $y_s$, $y_n$과 괄호가 $0_L$이다. 따라서 $\operatorname{ad}(x_s)$와 $\operatorname{ad}(y_s)$는 교환하는 대각화 가능 사상이고 그 합은 대각화 가능이다([[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]]의 (4)). $\operatorname{ad}(x_n) + \operatorname{ad}(y_n)$은 같은 항목의 (5)의 (ii)에 의해 멱영사상이다. $[x_s + y_s, x_n + y_n] = 0_L$이므로 (3)의 유일성에 의해 $x_s + y_s$와 $x_n + y_n$이 $x + y$의 두 부분이다.

(iv) [[homomorphism-theorems-for-lie-algebras|리 대수의 동형 정리]]의 (5)의 (iv)에 의해 $\varphi \circ \operatorname{ad}(x) = \operatorname{ad}(\varphi(x)) \circ \varphi$이고 $\varphi \circ \operatorname{ad}(x_s) = \operatorname{ad}(\varphi(x_s)) \circ \varphi$이다. 앞의 등식에 분해의 (4)를 쓰면 $\varphi \circ \operatorname{ad}(x_s) = \operatorname{ad}(\varphi(x)_s) \circ \varphi$이다. $\varphi$가 전사이므로 $\operatorname{ad}(\varphi(x_s)) = \operatorname{ad}(\varphi(x)_s)$이고, $L'$의 $\operatorname{ad}$가 단사이므로 $\varphi(x_s) = \varphi(x)_s$이다. $\varphi(x)_n = \varphi(x) - \varphi(x)_s = \varphi(x_n)$이다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_2(\mathbb{C})$의 원소]
$x = H + X$를 봅시다. $[H, X] = 2X \ne O$이므로 $H$와 $X$는 $x$의 추상 조르당 분해가 아닙니다. 행렬 $x$는 고윳값이 $1$, $-1$로 서로 다르므로 대각화 가능이고, 그러면 $\operatorname{ad}(x)$도 대각화 가능입니다([[jordan-chevalley-decomposition-over-c|조르당–슈발레 분해]]의 (5)의 (i)로 $2 \times 2$ 행렬 전체 위에서 대각화 가능이고, 불변 부분공간 $\mathfrak{sl}_2(\mathbb{C})$로 제한해도 그렇습니다). 따라서 $x_s = x$이고 $x_n = O$입니다. $\mathfrak{sl}_2(\mathbb{C})$의 행렬은 고윳값이 $c$, $-c$이므로 $c \ne 0$이면 대각화 가능이고 $c = 0$이면 멱영입니다. 그래서 두 부분 가운데 적어도 하나는 $O$입니다.
:::

:::example[$\mathfrak{sl}_3(\mathbb{C})$에서 두 부분이 모두 $O$가 아닌 원소]
$$
x = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -2 \end{pmatrix}
$$
의 대각합은 $0$입니다. $a = \operatorname{diag}(1, 1, -2)$와 $c = x - a$는 $\mathfrak{sl}_3(\mathbb{C})$의 원소이고 교환합니다. $a$는 대각화 가능이고 $c$는 멱영이므로 $\operatorname{ad}(a)$는 대각화 가능, $\operatorname{ad}(c)$는 멱영사상입니다. $\mathfrak{sl}_3(\mathbb{C})$는 반단순이므로 (3)의 유일성에 의해 $x_s = a$, $x_n = c$입니다.
:::

:::counterexample[반단순이 아니면 내부 미분이 아닌 미분이 있을 수 있다]
$1$차원 리 대수 $L$에서는 괄호가 모두 $0$이므로 모든 선형사상이 미분이고 내부 미분은 $o$뿐입니다. 항등함수 $i_L$은 내부 미분이 아닌 미분입니다. 한편 반단순이 아니어도 모든 미분이 내부 미분인 리 대수가 있습니다. $[x, y] = y$인 $2$차원 리 대수에서 $D$가 미분이면 $Dy = [Dx, y] + [x, Dy]$입니다. $Dx = \alpha x + \beta y$, $Dy = \gamma x + \delta y$를 넣으면 $\gamma x + \delta y = \alpha y + \delta y$이므로 $\gamma = 0$, $\alpha = 0$이고, 이때 $D = \operatorname{ad}(\delta x - \beta y)$입니다. (1)의 역은 성립하지 않습니다.
:::

:::counterexample[반단순이 아니면 분해가 하나가 아닐 수 있다]
$\{0_L\}$이 아닌 가환 리 대수 $L$에서는 모든 $x$에서 $\operatorname{ad}(x) = o$이므로 모든 원소가 ad-대각화 가능이면서 ad-멱영입니다. 원소 $a$를 아무것이나 골라 $x = a + (x - a)$로 써도 (3)의 네 조건이 성립합니다. 유일성에는 $\operatorname{ad}$가 단사라는 것이 쓰입니다.
:::

## 확인 질문

:::check[$L$이 반단순이고 $x$가 ad-멱영이며 $\operatorname{ad}(x)$가 대각화 가능이면 $x$는 무엇인가?]
$0_L$입니다. (4)의 (ii)의 마지막 문장입니다. $\operatorname{ad}(x)$가 대각화 가능이면서 멱영사상이므로 $o$이고, 반단순이면 $\operatorname{ad}$가 단사이기 때문입니다.
:::

:::check[(4)의 (iii)에서 $[x, y] = 0_L$을 빼면 어떻게 되는가?]
성립하지 않을 수 있습니다. $\mathfrak{sl}_2(\mathbb{C})$에서 $X$와 $Y$는 ad-멱영이므로 $X_s = Y_s = O$입니다. 그러나 $X + Y$의 고윳값은 $1$, $-1$이므로 $X + Y$는 ad-대각화 가능이고 $(X + Y)_s = X + Y \ne O$입니다.
:::
