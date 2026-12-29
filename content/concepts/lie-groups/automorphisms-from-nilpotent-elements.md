---
title: 멱영원에서 나온 자기동형
title_en: Automorphisms from Nilpotent Elements
aliases: [멱영 미분의 지수, 내부 자기동형, 리 대수의 자기동형군, exponential of a nilpotent derivation, elementary automorphisms]
kind: theorem
field: lie-groups
msc: ["17B40", "17B20"]
level: undergrad
summary: 유한차원 복소 리 대수의 멱영인 미분을 지수의 유한합에 넣으면 리 대수의 자기동형이 된다. 딸림 사상이 멱영인 원소들에서 이렇게 얻은 자기동형은 자기동형군의 정규부분군을 생성한다.
requires: [lie-algebra, derivation-of-a-lie-algebra, common-kernel-of-nilpotent-maps, subgroup-generated-by-a-subset, derivations-and-jordan-decomposition-in-semisimple-lie-algebras, dimension-over-a-field, group, normal-subgroup, radical-of-a-lie-algebra, toral-subalgebra, binomial-coefficient, binomial-theorem, root-space-decomposition, sl2-triple-of-a-root]
proof: full
sources:
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.2 Matrix Lie algebras and derivations, Lemma 1.2.9, p.11–12, Exercise 1.2.15, p.14, Exercise 1.2.16, p.14–15; Chapter 2, 2.1 Weights and weight spaces, Lemma 2.1.9, p.50, 2.4 Semisimplicity, Lemma 2.4.1 의 (a)와 그 증명, p.72–73; Chapter 3, 3.5 Introducing Chevalley groups 의 첫 문단, p.156"
    checked: original
    note: "Lemma 1.2.9 가 멱영인 미분의 지수가 자기동형이고 역이 부호를 바꾼 것의 지수라는 (1)의 내용이다. (1)의 합의 법칙은 교환하는 두 멱영인 미분에 관한 Exercise 1.2.15 의 경우이다. Exercise 1.2.16 의 (a)는 멱영행렬이 ad-멱영이라는 (4)의 첫 결론이고 거꾸로도 참인지 묻는다. 반례 'ad-멱영이라고 멱영행렬인 것은 아니다' 가 그 답이다. (b)는 예 '$\\mathfrak{sl}_2(\\mathbb{C})$에서의 계산' 의 자기동형을 행렬로 적게 한다. (3)은 Lemma 2.1.9 와, 단순근에 대한 Lemma 2.4.1 의 증명의 계산이다. 예 '반사를 일으키는 자기동형' 은 Lemma 2.4.1 의 (a)에서 t = 1 로 둔 것과 같고, 단순근이 아닌 근에서도 계산이 같다. 3.5절은 단순근 벡터에서 나온 자기동형들만으로 부분군을 생성하고, 이 항목은 모든 ad-멱영인 원소에서 나온 것으로 생성한다. 이 부분군은 극대 토랄 부분대수의 켤레를 말하는 데 쓴다."
  - ref: hall-groups-and-representations
    loc: "3장 Lie Algebras and the Exponential Mapping, 8절 Lie Algebras, 식 (3.17), p.48; 10절 Exercises, 연습문제 13, p.51–52"
    checked: original
    note: "(4)의 식에 해당한다. 연습문제 13 은 ad 의 거듭제곱을 이항계수로 펴고 급수를 곱해 임의의 행렬에서 이 식을 확인하게 한다. 이 항목은 멱영행렬만 다루어 합이 유한하고, 왼쪽 곱과 오른쪽 곱으로 정한 두 교환하는 사상의 지수로 나누어 증명한다."
  - ref: etingof-lie-groups
    loc: "8절 Lie algebras, 8.1 The Jacobi identity, Proposition 8.3, p.45"
    checked: original
    note: "리 군에서 (4)에 해당하는 식이다. 멱영이라는 가정이 없고, 두 곡선이 같은 미분방정식을 만족한다는 것으로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
리 대수의 동형사상은 [[lie-algebra|리 대수]], 미분과 $\operatorname{ad}(x)$는 [[derivation-of-a-lie-algebra|리 대수의 미분]], 멱영사상과 영사상 $o$는 [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]], 생성하는 부분군은 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]], ad-멱영은 [[derivations-and-jordan-decomposition-in-semisimple-lie-algebras|반단순 리 대수의 미분과 조르당 분해]]의 것이다.

$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] 리 대수라 하자. $L$에서 $L$로의 리 대수의 동형사상을 $L$의 **자기동형**(automorphism)이라 하고 그 전체를 $\operatorname{Aut}(L)$로 쓴다. $\operatorname{Aut}(L)$은 합성에 관하여 [[group|군]]이고 항등원은 $i_L$이다.

선형사상 $T : L \to L$이 멱영이면
$$
\exp(T) = \sum_{k=0}^{m} \frac{1}{k!}T^k
$$
로 둔다. $m$은 $T^{m+1} = o$인 $0$ 이상의 정수이고, 값은 $m$을 고르는 데 달려 있지 않다. $T^0 = i_L$이다. $x \in L$이 ad-멱영이라는 것은 $\operatorname{ad}(x)$가 멱영사상이라는 것이다. 다음이 성립한다.

1. (멱영인 미분의 지수) $d : L \to L$이 멱영인 미분이면 $\exp(d) \in \operatorname{Aut}(L)$이다. 모든 $s, t \in \mathbb{C}$에서 $sd$와 $td$는 멱영인 미분이고
   $$
   \begin{aligned}
   &\exp(sd) \circ \exp(td) \\
   &= \exp((s + t)d)
   \end{aligned}
   $$
   이다. 특히 $\exp(d)^{-1} = \exp(-d)$이다.
2. (켤레) $x \in L$이 ad-멱영이면 $\exp(\operatorname{ad}(x)) \in \operatorname{Aut}(L)$이다. $\varphi \in \operatorname{Aut}(L)$이면 $\varphi(x)$도 ad-멱영이고
   $$
   \begin{aligned}
   &\varphi \circ \exp(\operatorname{ad}(x)) \circ \varphi^{-1} \\
   &= \exp(\operatorname{ad}(\varphi(x)))
   \end{aligned}
   $$
   이다. $L$의 모든 ad-멱영인 원소 $x$에 대한 $\exp(\operatorname{ad}(x))$ 전체가 생성하는 $\operatorname{Aut}(L)$의 부분군을 $\mathcal{E}(L)$로 쓴다. $\mathcal{E}(L)$은 $\operatorname{Aut}(L)$의 [[normal-subgroup|정규부분군]]이다.
3. (근 벡터) $L$이 [[radical-of-a-lie-algebra|반단순]]이고 $\mathfrak{t}$가 $L$의 [[toral-subalgebra|극대 토랄 부분대수]]이며 $\alpha$가 $\mathfrak{t}$에 관한 $L$의 근이면, 모든 $x \in L_\alpha$는 ad-멱영이고 $\exp(\operatorname{ad}(x)) \in \mathcal{E}(L)$이다. $h \in \mathfrak{t}$이면
   $$
   \exp(\operatorname{ad}(x))(h) = h - \alpha(h)x
   $$
   이다.
4. (행렬로 계산하기) $n \ge 1$이고 $L$이 [[lie-algebra|리 대수]] $\mathfrak{gl}_n(\mathbb{C})$의 부분 리 대수이며 $A \in L$이 멱영행렬, 곧 $A^{m+1} = O$인 정수 $m \ge 0$이 있는 행렬이면, $A$는 $L$의 ad-멱영인 원소이다. $e^A = \sum_{k=0}^{m} \frac{1}{k!}A^k$로 두면($A^0 = I_n$이다) 이것은 $m$을 고르는 데 달려 있지 않다. $e^A$는 가역이고 $(e^A)^{-1} = e^{-A}$이며, 모든 $B \in L$에서
   $$
   \exp(\operatorname{ad}(A))(B) = e^ABe^{-A}
   $$
   이다.
:::

:::english
Isomorphisms of Lie algebras, derivations and $\operatorname{ad}(x)$, nilpotent maps and the zero map $o$, generated subgroups and ad-nilpotent elements are as defined earlier.

Let $L$ be a finite-dimensional Lie algebra over $\mathbb{C}$. An isomorphism of Lie algebras from $L$ to $L$ is called an **automorphism** of $L$, and the set of all of them is written $\operatorname{Aut}(L)$. It is a group under composition with identity $i_L$.

For a nilpotent linear map $T : L \to L$ put $\exp(T) = \sum_{k=0}^{m} \frac{1}{k!}T^k$, where $m \ge 0$ is an integer with $T^{m+1} = o$. The value does not depend on the choice of $m$, and $T^0 = i_L$. An element $x \in L$ is ad-nilpotent when $\operatorname{ad}(x)$ is a nilpotent map. The following hold.

1. (Exponential of a nilpotent derivation) If $d : L \to L$ is a nilpotent derivation, then $\exp(d) \in \operatorname{Aut}(L)$. For all $s, t \in \mathbb{C}$ the maps $sd$ and $td$ are nilpotent derivations and $\exp(sd) \circ \exp(td) = \exp((s + t)d)$. In particular $\exp(d)^{-1} = \exp(-d)$.
2. (Conjugation) If $x \in L$ is ad-nilpotent, then $\exp(\operatorname{ad}(x)) \in \operatorname{Aut}(L)$. If $\varphi \in \operatorname{Aut}(L)$, then $\varphi(x)$ is also ad-nilpotent and $\varphi \circ \exp(\operatorname{ad}(x)) \circ \varphi^{-1} = \exp(\operatorname{ad}(\varphi(x)))$. We write $\mathcal{E}(L)$ for the subgroup of $\operatorname{Aut}(L)$ generated by all $\exp(\operatorname{ad}(x))$ with $x \in L$ ad-nilpotent. It is a normal subgroup of $\operatorname{Aut}(L)$.
3. (Root vectors) If $L$ is semisimple, $\mathfrak{t}$ is a maximal toral subalgebra of $L$ and $\alpha$ is a root of $L$ with respect to $\mathfrak{t}$, then every $x \in L_\alpha$ is ad-nilpotent and $\exp(\operatorname{ad}(x)) \in \mathcal{E}(L)$. For $h \in \mathfrak{t}$ we have $\exp(\operatorname{ad}(x))(h) = h - \alpha(h)x$.
4. (Computing with matrices) Let $n \ge 1$, let $L$ be a subalgebra of $\mathfrak{gl}_n(\mathbb{C})$ and let $A \in L$ be a nilpotent matrix, that is, $A^{m+1} = O$ for some integer $m \ge 0$. Then $A$ is an ad-nilpotent element of $L$. Put $e^A = \sum_{k=0}^{m} \frac{1}{k!}A^k$, where $A^0 = I_n$; this does not depend on the choice of $m$. Then $e^A$ is invertible with $(e^A)^{-1} = e^{-A}$, and $\exp(\operatorname{ad}(A))(B) = e^ABe^{-A}$ for all $B \in L$.
:::

## 직관

행렬 $B$를 가역행렬 $g$로 켤레한 $gBg^{-1}$은 괄호를 보존합니다. 행렬로 주어지지 않은 리 대수에는 $g$로 쓸 것이 없습니다. 그래도 $g = e^A$ 꼴이면 켤레를 $A$와의 괄호만으로 적을 수 있습니다. $B$에 $[A, B]$를 더하고, $[A, [A, B]]$의 절반을 더하고, 이렇게 이어 가면 $e^ABe^{-A}$가 됩니다. 이 식에는 리 괄호밖에 없으므로 모든 리 대수에서 뜻이 있습니다.

일반적으로는 이 합이 무한급수라 수렴을 따져야 합니다. $\operatorname{ad}(x)$가 멱영이면 합이 유한 번에 끝나므로 극한이 필요 없습니다. 반단순 리 대수에는 그런 원소가 넉넉합니다. 근 벡터가 모두 그렇습니다.

지수를 씌우면 왜 괄호를 보존할까요? 미분은 $d[x, y] = [dx, y] + [x, dy]$를 만족합니다. $d$를 거듭 쓰면 이항정리와 같은 모양의 식이 나오고, $k!$로 나누면 이항계수가 약분되어 두 지수의 곱으로 갈라집니다. $e^{s+t} = e^se^t$와 같은 계산입니다.

$\mathcal{E}(L)$은 이런 자기동형을 유한 번 합성해 얻는 것 전체입니다. $L$만으로 정해지고 $\mathfrak{t}$를 고르지 않습니다. 그래서 두 극대 토랄 부분대수를 서로 옮기는 일에 알맞습니다.

## 증명

:::idea
미분을 거듭 쓴 라이프니츠 공식을 $k!$로 나누어 더하면 $\exp(d)[x, y] = [\exp(d)x, \exp(d)y]$가 된다. 지수의 합의 법칙은 이항정리이다. $\varphi \circ \operatorname{ad}(x) \circ \varphi^{-1} = \operatorname{ad}(\varphi(x))$이므로 켤레는 지수 안으로 들어간다.
:::

:::hint
$\frac{1}{k!}\binom{k}{i} = \frac{1}{i!\,(k-i)!}$이다. $T^{m+1} = o$이면 $m$보다 큰 지수의 항은 더해도 $0$이므로 합의 범위를 넉넉히 잡을 수 있다.
:::

:::hint
(4)에서는 $A$를 왼쪽에 곱하는 사상과 오른쪽에 곱하는 사상이 교환한다는 것을 쓴다.
:::

:::proof
$\operatorname{Aut}(L)$이 군인 것은 동형사상의 합성과 역사상이 동형사상이기 때문이다([[lie-algebra|리 대수]]의 (7)의 (i)). $T^{m+1} = o$이면 $k > m$인 모든 $k$에서 $T^k = o$이므로 $\exp(T)$는 $m$을 고르는 데 달려 있지 않다.

먼저 선형사상 $S, T : L \to L$에 대하여 다음 (가)를 보인다.
$$
\begin{gathered}
S, T\text{가 멱영이고 } S \circ T = T \circ S\text{이면} \\
S + T\text{는 멱영이고} \\
\exp(S) \circ \exp(T) = \exp(S + T)
\end{gathered}
$$
$S^{m+1} = T^{m+1} = o$라 하자. $S$와 $T$는 교환하므로, [[binomial-coefficient|이항계수]]의 파스칼 규칙과 (6)을 써서 [[binomial-theorem|이항정리]]처럼 $k$에 대한 귀납으로
$$
\begin{aligned}
&\frac{1}{k!}(S + T)^k \\
&= \sum_{i=0}^{k} \frac{1}{i!}S^i \circ \frac{1}{(k-i)!}T^{k-i}
\end{aligned}
$$
를 얻는다. $k \ge 2m + 1$이면 $i \ge m + 1$이거나 $k - i \ge m + 1$이므로 $(S + T)^k = o$이다. $k$를 $0$부터 $2m$까지 더하면 오른쪽은 $i + j \le 2m$인 모든 $i, j \ge 0$에 대한 $\frac{1}{i!}S^i \circ \frac{1}{j!}T^j$의 합이다. $i > m$이거나 $j > m$인 항은 $o$이고, $i, j \le m$이면 $i + j \le 2m$이므로, 이 합은 $\exp(S) \circ \exp(T)$이다.

**1의 증명.** $sd$는 미분이고 $(sd)^k = s^kd^k$이므로 멱영이다. $sd$와 $td$는 교환하므로 (가)에 의해 $\exp(sd) \circ \exp(td) = \exp((s + t)d)$이다. $s = 1$, $t = -1$로 두면 $\exp(d) \circ \exp(-d) = \exp(o) = i_L$이고 순서를 바꾸어도 같으므로, $\exp(d)$는 전단사이고 역사상은 $\exp(-d)$이다.

$d^{m+1} = o$라 하고 $x, y \in L$이라 하자. [[derivation-of-a-lie-algebra|리 대수의 미분]]의 (4)의 (ii)를 $k!$로 나누면
$$
\begin{aligned}
&\frac{1}{k!}d^k([x, y]) \\
&= \sum_{i=0}^{k} \Bigl[\frac{1}{i!}d^i(x), \frac{1}{(k-i)!}d^{k-i}(y)\Bigr]
\end{aligned}
$$
이다. $k$를 $0$부터 $2m$까지 더한다. $k > m$이면 $d^k = o$이므로 왼쪽은 $\exp(d)([x, y])$이고, 오른쪽은 (가)의 증명과 같은 까닭으로 $i, j \le m$인 항만 남아 $[\exp(d)(x), \exp(d)(y)]$이다. 따라서 $\exp(d) \in \operatorname{Aut}(L)$이다.

**2의 증명.** $\operatorname{ad}(x)$는 미분이므로([[derivation-of-a-lie-algebra|리 대수의 미분]]의 (2)의 (i)) 첫 문장은 (1)이다. $y \in L$이면
$$
\begin{aligned}
\varphi(\operatorname{ad}(x)(\varphi^{-1}(y))) &= [\varphi(x), y] \\
&= \operatorname{ad}(\varphi(x))(y)
\end{aligned}
$$
이므로 $\varphi \circ \operatorname{ad}(x) \circ \varphi^{-1} = \operatorname{ad}(\varphi(x))$이다. 따라서 모든 $k \ge 0$에서 $\varphi \circ \operatorname{ad}(x)^k \circ \varphi^{-1} = \operatorname{ad}(\varphi(x))^k$이고, $\varphi(x)$는 ad-멱영이며, $\frac{1}{k!}$을 곱해 더하면 식을 얻는다. 이 식에 의해 생성원의 집합은 $\varphi$에 의한 켤레로 자기 자신 안에 옮겨진다. 이것이 모든 $\varphi \in \operatorname{Aut}(L)$에서 성립하므로 $\mathcal{E}(L)$은 정규부분군이다([[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (9)).

**3의 증명.** $x \in L_\alpha$는 ad-멱영이다([[root-space-decomposition|반단순 리 대수의 근 공간 분해]]의 (2)). $h \in \mathfrak{t}$이면 $\operatorname{ad}(x)(h) = -[h, x] = -\alpha(h)x$이고 $\operatorname{ad}(x)^2(h) = -\alpha(h)[x, x] = 0_L$이므로 $\exp(\operatorname{ad}(x))(h) = h - \alpha(h)x$이다.

**4의 증명.** $A^{m+1} = O$라 하고 $M = \mathfrak{gl}_n(\mathbb{C})$라 하자. $S(B) = AB$, $T(B) = -BA$로 정한 선형사상 $S, T : M \to M$은 교환하고 $S^{m+1} = T^{m+1} = o$이다. (가)의 증명은 $L$의 괄호를 쓰지 않으므로 $M$ 위의 사상에도 통한다. 따라서 $S + T$는 멱영이고 $\exp(S) \circ \exp(T) = \exp(S + T)$이다. $L$은 $S + T$로 닫혀 있고 $S + T$의 $L$로의 제한은 $\operatorname{ad}(A)$이므로 $A$는 $L$의 ad-멱영인 원소이다. $\exp(S)(B) = e^AB$이고 $\exp(T)(B) = Be^{-A}$이므로 $B \in L$이면 $\exp(\operatorname{ad}(A))(B) = e^ABe^{-A}$이다. $L = M$, $B = I_n$이면 $\operatorname{ad}(A)(I_n) = O$이므로 $e^Ae^{-A} = I_n$이다. $A$를 $-A$로 바꾸면 $e^{-A}e^A = I_n$이다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_2(\mathbb{C})$에서의 계산]
$e = E_{1,2}$, $h = E_{1,1} - E_{2,2}$, $f = E_{2,1}$이고 $t \in \mathbb{C}$라 합시다. $\operatorname{ad}(te)$는 $f$를 $th$로, $h$를 $-2te$로, $e$를 $O$로 보내므로
$$
\begin{aligned}
\exp(\operatorname{ad}(te))(e) &= e, \\
\exp(\operatorname{ad}(te))(h) &= h - 2te, \\
\exp(\operatorname{ad}(te))(f) &= f + th - t^2e
\end{aligned}
$$
입니다. (4)로 계산해도 같습니다. $e^{te} = \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}$이고
$$
\begin{aligned}
&\begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & -t \\ 0 & 1 \end{pmatrix} \\
&= \begin{pmatrix} t & -t^2 \\ 1 & -t \end{pmatrix}
\end{aligned}
$$
입니다.
:::

:::example[반사를 일으키는 자기동형]
$L$이 반단순이고 $e_\alpha, h_\alpha, f_\alpha$가 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]]의 $\mathfrak{sl}_2$-삼중이라 합시다. $\tau = \exp(\operatorname{ad}(e_\alpha)) \circ \exp(-\operatorname{ad}(f_\alpha)) \circ \exp(\operatorname{ad}(e_\alpha))$는 $\mathcal{E}(L)$의 원소입니다. $\alpha(h) = 0$인 $h \in \mathfrak{t}$는 $e_\alpha$, $f_\alpha$와 교환하므로 $\tau(h) = h$입니다. $h_\alpha$에서는 차례로
$$
\begin{aligned}
&h_\alpha, \quad h_\alpha - 2e_\alpha, \\
&-h_\alpha - 2e_\alpha, \quad -h_\alpha
\end{aligned}
$$
가 되어 $\tau(h_\alpha) = -h_\alpha$입니다. 그러므로 모든 $h \in \mathfrak{t}$에서 $\tau(h) = h - \alpha(h)h_\alpha$이고 $\tau(\mathfrak{t}) = \mathfrak{t}$입니다. 근계의 반사를 $\mathfrak{t}$ 쪽에서 본 것입니다.
:::

:::counterexample[미분이 아닌 멱영사상의 지수는 자기동형이 아닐 수 있다]
$\mathfrak{sl}_2(\mathbb{C})$에서 $T(e) = h$, $T(h) = T(f) = O$로 정한 선형사상은 $T^2 = o$입니다. $\exp(T)$는 $e$를 $e + h$로 보내고 $h$, $f$를 그대로 둡니다. $[h, e] = 2e$인데 $[h, e + h] = 2e$이고 $\exp(T)(2e) = 2e + 2h$이므로 괄호를 보존하지 않습니다.
:::

:::counterexample[ad-멱영이라고 멱영행렬인 것은 아니다]
$\mathfrak{gl}_2(\mathbb{C})$에서 $I_2$는 모든 행렬과 교환하므로 $\operatorname{ad}(I_2) = o$이고, $I_2$는 ad-멱영입니다. 그러나 $I_2$는 멱영행렬이 아닙니다. (4)는 거꾸로 읽을 수 없습니다.
:::

## 확인 질문

:::check[$L$이 가환이면 $\mathcal{E}(L)$은 무엇인가?]
모든 $x$에서 $\operatorname{ad}(x) = o$이므로 $\exp(\operatorname{ad}(x)) = i_L$이고 $\mathcal{E}(L) = \{i_L\}$입니다. $L = \{0_L\}$도 이 경우입니다. $\operatorname{Aut}(L)$은 $L$의 선형동형사상 전체이므로 $L \ne \{0_L\}$이면 $\mathcal{E}(L)$보다 큽니다.
:::

:::check[$x$가 ad-멱영이고 $[x, y] = 0_L$이면 $\exp(\operatorname{ad}(x))(y)$는 무엇인가?]
$y$입니다. $k \ge 1$인 항에서 $\operatorname{ad}(x)^k(y) = 0_L$이기 때문입니다. 특히 $\exp(\operatorname{ad}(x))(x) = x$입니다.
:::
