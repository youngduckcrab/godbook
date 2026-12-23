---
title: 분해군과 관성군
title_en: Decomposition Groups and Inertia Groups
aliases: [분해군, 관성군, decomposition group, inertia group, 소 아이디얼의 안정자]
kind: definition
field: number-theory
msc: ["11R32", "11S15"]
level: undergrad
summary: "갈루아 군의 원소 가운데 소 아이디얼 P 를 자기 자신으로 옮기는 것 전체가 P 의 분해군이고, P 를 법으로 아무것도 바꾸지 않는 것 전체가 P 의 관성군이다. 분해군의 위수는 분기 지수와 잔류 차수의 곱이다."
requires: [galois-number-field, galois-group-permutes-primes, number-field, primes-above-a-rational-prime, norm-of-an-ideal, ring-of-integers-of-a-number-field, stabilizer-and-fixed-points, orbit-stabilizer-theorem, group-action-examples, subgroup, normal-subgroup, lagrange-theorem, quadratic-field, conjugation-on-quadratic-field, splitting-of-primes]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "9.3절 The Decomposition Group, Definition 9.3.1, 그 뒤의 본문, Lemma 9.3.2 p.104; 9.3.2소절 The Exact Sequence, Definition 9.3.6 과 Corollary 9.3.7 p.106, Proposition 9.3.8 p.107; 20장 Exercises, 연습문제 38 p.207"
    checked: original
    note: "분해군의 정의가 Definition 9.3.1 이고, Lemma 9.3.2 는 한 소수 위의 소 아이디얼의 분해군이 서로 G 안에서 켤레라는 것((3))을 적는다. 분해군이 안정자라는 것과 [G : D] = g 는 그 앞의 본문에, 위수가 ef 라는 것은 Corollary 9.3.7 의 증명에 있고, (1)과 (2)에 해당한다. 출처는 관성군을 분해군에서 잔류체의 갈루아 군으로 가는 준동형의 핵으로 정의하고(Definition 9.3.6), Proposition 9.3.8 에서 이 항목의 정의와 같은 조건을 얻는다. 이 항목은 그 조건을 정의로 삼는다. 연습문제 38 은 분해군이 갈루아 군 전체인 예, 위수가 1 인 예, 정규부분군이 아닌 예를 묻는다. 앞의 둘은 예시 '$2$와 $3$에서 본 $\\iota(\\mathbb{Q})(i)$'에 나온다."
  - ref: chen-napkin
    loc: "Ramification theory 장, (Optional) Decomposition and inertia groups 절, alg-NT/ramification.tex:282–318, 360–361, Example [Different primes have different K^D] :439–459"
    checked: original
    note: "312–316행의 정의가 분해군이다. 317–318행은 σ(P) 가 P 에 포함되기만 해도 같다는 것을 노름으로 설명하며, 이것이 (1)의 첫 문장이다. 360–361행은 관성군을 준동형의 핵으로 정의한다. 439–459행의 예는 X³ − 2 의 근을 모두 붙인 체에서 5 위의 세 소 아이디얼의 분해군이 서로 다른 켤레부분군이라는 것으로, (3)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
갈루아 수체와 갈루아 군은 [[galois-number-field|갈루아 수체]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], $p$ 위의 소 아이디얼과 $\sigma(P)$, 공통값 $e$, $f$, $g$는 [[galois-group-permutes-primes|갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다]], 분기 지수 $e_P$, 잔류 차수 $f_P$, "완전히 갈라진다"는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 것이다. 안정자는 [[stabilizer-and-fixed-points|안정자와 고정점]], $\tau A \tau^{-1}$은 [[group-action-examples|군의 작용의 예]]의 (4), 지표 $[G : H]$는 [[lagrange-theorem|라그랑주 정리]]의 것이다.

$K$는 차수가 $n$인 갈루아 수체이고 $G$는 그 갈루아 군이며, $p$는 소수이고 $P$는 $p$ 위의 $\mathcal{O}_K$의 소 아이디얼이다.

**정의.**
$$
\begin{aligned}
\mathsf{D}_P &= \{\sigma \in G : \sigma(P) = P\}, \\
\mathsf{I}_P &= \{\sigma \in G : \text{모든 } x \in \mathcal{O}_K \text{에서 } \\
&\qquad \sigma(x) - x \in P\}
\end{aligned}
$$
로 둔다. $\mathsf{D}_P$를 $P$의 **분해군**(decomposition group), $\mathsf{I}_P$를 $P$의 **관성군**(inertia group)이라 한다.

다음이 성립한다.

1. (부분군) $\sigma \in G$에 대하여 $\sigma \in \mathsf{D}_P$인 것은 정확히 $\sigma(P) \subseteq P$일 때이다. $\mathsf{D}_P$는 $p$ 위의 소 아이디얼 전체 위의 $G$의 작용에서 $P$의 안정자이고, $G$의 [[subgroup|부분군]]이다. $\mathsf{I}_P \subseteq \mathsf{D}_P$이고 $\mathsf{I}_P$는 $\mathsf{D}_P$의 [[normal-subgroup|정규부분군]]이다.
2. (위수) $|\mathsf{D}_P| = e_P f_P$이고 $[G : \mathsf{D}_P] = g$이다. $\sigma \mathsf{D}_P$에 $\sigma(P)$를 대응시키는 함수는 왼쪽 잉여류 전체의 집합 $G/\mathsf{D}_P$에서 $p$ 위의 소 아이디얼 전체의 집합으로 가는 전단사이다.
3. (소 아이디얼을 옮길 때) $\tau \in G$이면
   $$
   \begin{aligned}
   \mathsf{D}_{\tau(P)} &= \tau \mathsf{D}_P \tau^{-1}, \\
   \mathsf{I}_{\tau(P)} &= \tau \mathsf{I}_P \tau^{-1}
   \end{aligned}
   $$
   이다. $G$가 아벨군이면, $p$ 위의 모든 소 아이디얼 $Q$에서 $\mathsf{D}_Q = \mathsf{D}_P$이고 $\mathsf{I}_Q = \mathsf{I}_P$이다.
4. (양 끝) $\mathsf{D}_P = G$인 것은 정확히 $p$ 위의 소 아이디얼이 $P$뿐일 때이다. $\mathsf{D}_P = \{i_K\}$인 것은 정확히 $p$가 $K$에서 완전히 갈라질 때이다.
5. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$라 하자. [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 말로, $p$가 $\mathcal{O}_d$에서 갈라지면 $\mathsf{D}_P = \{i_K\}$이고, 분기하거나 관성이면 $\mathsf{D}_P = G = \{i_K, \sigma_d\}$이다. $\sigma_d$는 [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 것이다.
:::

:::english
Galois number fields and Galois groups, prime ideals above $p$, $\sigma(P)$, the common values $e$, $f$, $g$, the ramification index $e_P$, the residue degree $f_P$, complete splitting, stabilizers, $\tau A \tau^{-1}$, and indices $[G : H]$ are as in the corresponding entries.

$K$ is a Galois number field of degree $n$ with Galois group $G$, $p$ is a prime number, and $P$ is a prime ideal of $\mathcal{O}_K$ above $p$.

**Definition.** Put $\mathsf{D}_P = \{\sigma \in G : \sigma(P) = P\}$ and $\mathsf{I}_P = \{\sigma \in G : \sigma(x) - x \in P \text{ for all } x \in \mathcal{O}_K\}$. We call $\mathsf{D}_P$ the **decomposition group** of $P$ and $\mathsf{I}_P$ the **inertia group** of $P$.

The following hold.

1. (Subgroups) For $\sigma \in G$, we have $\sigma \in \mathsf{D}_P$ exactly when $\sigma(P) \subseteq P$. The set $\mathsf{D}_P$ is the stabilizer of $P$ in the action of $G$ on the set of all prime ideals above $p$, and it is a subgroup of $G$. We have $\mathsf{I}_P \subseteq \mathsf{D}_P$, and $\mathsf{I}_P$ is a normal subgroup of $\mathsf{D}_P$.
2. (Orders) $|\mathsf{D}_P| = e_P f_P$ and $[G : \mathsf{D}_P] = g$. Sending $\sigma \mathsf{D}_P$ to $\sigma(P)$ is a bijection from the set $G/\mathsf{D}_P$ of all left cosets onto the set of all prime ideals above $p$.
3. (Moving the prime ideal) If $\tau \in G$, then $\mathsf{D}_{\tau(P)} = \tau \mathsf{D}_P \tau^{-1}$ and $\mathsf{I}_{\tau(P)} = \tau \mathsf{I}_P \tau^{-1}$. If $G$ is abelian, then $\mathsf{D}_Q = \mathsf{D}_P$ and $\mathsf{I}_Q = \mathsf{I}_P$ for every prime ideal $Q$ above $p$.
4. (The two extremes) $\mathsf{D}_P = G$ exactly when $P$ is the only prime ideal above $p$. $\mathsf{D}_P = \{i_K\}$ exactly when $p$ splits completely in $K$.
5. (Quadratic fields) Let $d$ be a squarefree integer other than $1$ and $K = \iota(\mathbb{Q})(\sqrt{d})$. If $p$ splits in $\mathcal{O}_d$, then $\mathsf{D}_P = \{i_K\}$; if $p$ ramifies or is inert, then $\mathsf{D}_P = G = \{i_K, \sigma_d\}$. Here $\sigma_d$ is the conjugation on the quadratic field.
:::

## 직관

갈루아 군은 $p$ 위의 소 아이디얼들을 서로 바꿉니다. 그 가운데 하나인 $P$에 눈을 고정하면, $P$를 제자리에 두는 원소들이 남습니다. 이것이 분해군입니다. 궤도의 크기와 안정자의 크기를 곱하면 군의 크기이므로, 소 아이디얼이 많이 나올수록($g$가 클수록) 분해군은 작습니다. $n = efg$에서 $g$를 떼고 남은 $ef$가 분해군의 위수입니다.

$P$를 제자리에 두는 원소는 잔류체 $\mathcal{O}_K/P$를 움직입니다. $x$와 $y$의 차가 $P$에 있으면 옮긴 뒤에도 차가 $P$에 있기 때문입니다. 관성군은 그 가운데 잔류체를 전혀 움직이지 않는 원소들입니다. $\mathcal{O}_K$의 원소는 움직이지만 움직인 만큼이 $P$에 들어 있어 잔류체에서는 보이지 않습니다. 분기하는 소수에서 이런 원소가 생깁니다. 예를 들어 $\iota(\mathbb{Q})(i)$에서 $i$와 $-i$의 차 $2i$는 $2$ 위의 소 아이디얼에 속하므로, 켤레를 취해도 그 잔류체에서는 아무 일도 일어나지 않습니다.

이차 수체에서 "$p$가 관성이다"라는 말은 소수의 성질이고, 여기의 관성군은 군입니다. 이름은 닮았지만 $p$가 관성이면 $\mathsf{D}_P$가 전체이고 $\mathsf{I}_P$는 오히려 자명합니다.

## 증명

:::idea
분해군에 관한 것은 모두 안정자의 일반론입니다. 관성군에 관한 것은 $\sigma(x) - x$를 두 단계로 나누어 직접 계산합니다.
:::

:::hint
$\tau \in G$이고 $\sigma \in \mathsf{I}_P$이면 $y = \tau^{-1}(x)$로 두고 $\tau\sigma\tau^{-1}(x) - x = \tau(\sigma(y) - y)$를 보세요.
:::

:::proof
**(1)** $\sigma(P) \subseteq P$라 하자. 갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다의 (1)에 의해 두 아이디얼의 노름이 같으므로 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (3)의 (i)에 의해 $\sigma(P) = P$이다. 역은 분명하다. $\mathsf{D}_P$는 정의에 의해 $P$의 안정자이고, 안정자와 고정점의 (1)에 의해 부분군이다.

$\sigma \in \mathsf{I}_P$이고 $x \in P$이면 $\sigma(x) = x + (\sigma(x) - x) \in P$이므로 $\sigma(P) \subseteq P$이고 $\sigma \in \mathsf{D}_P$이다. $i_K \in \mathsf{I}_P$이다. $\sigma, \tau \in \mathsf{I}_P$이고 $x \in \mathcal{O}_K$이면
$$
\begin{aligned}
\sigma\tau(x) - x &= \sigma(\tau(x) - x) \\
&\quad + (\sigma(x) - x)
\end{aligned}
$$
이고, 첫 항은 $\sigma(P) = P$에, 둘째 항은 $P$에 속하므로 $\sigma\tau \in \mathsf{I}_P$이다. 또 $\sigma^{-1}(x) - x = -\sigma^{-1}(\sigma(x) - x) \in \sigma^{-1}(P) = P$이므로 $\sigma^{-1} \in \mathsf{I}_P$이다. 따라서 $\mathsf{I}_P$는 $\mathsf{D}_P$의 부분군이다. 정규부분군이라는 것은 아래 (3)의 둘째 등식에 의해 $\tau \in \mathsf{D}_P$이면 $\tau \mathsf{I}_P \tau^{-1} = \mathsf{I}_{\tau(P)} = \mathsf{I}_P$이기 때문이다. (3)의 증명은 이 사실을 쓰지 않는다.

**(2)** 앞 항목의 (3)에 의해 $P$의 궤도는 $p$ 위의 소 아이디얼 전체이고 원소가 $g$개이다. [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (1)이 전단사를 주고, (2)에 의해 $[G : \mathsf{D}_P] = g$, (3)에 의해 $n = g\,|\mathsf{D}_P|$이다. $n = efg$이므로 $|\mathsf{D}_P| = ef = e_P f_P$이다.

**(3)** 첫 등식은 안정자와 고정점의 (3)이다. $\sigma \in \mathsf{I}_P$이고 $x \in \mathcal{O}_K$이면 $y = \tau^{-1}(x) \in \mathcal{O}_K$에 대하여
$$
\begin{aligned}
\tau\sigma\tau^{-1}(x) - x &= \tau(\sigma(y) - y) \\
&\in \tau(P)
\end{aligned}
$$
이다. 따라서 모든 $P$와 $\tau$에서 $\tau \mathsf{I}_P \tau^{-1} \subseteq \mathsf{I}_{\tau(P)}$이다. 이것을 $\tau(P)$와 $\tau^{-1}$에 쓰면 $\tau^{-1} \mathsf{I}_{\tau(P)} \tau \subseteq \mathsf{I}_P$이므로 반대 포함도 성립한다.

$G$가 아벨군이면 $\tau \mathsf{D}_P \tau^{-1} = \mathsf{D}_P$, $\tau \mathsf{I}_P \tau^{-1} = \mathsf{I}_P$이고, $p$ 위의 소 아이디얼 $Q$는 어떤 $\tau \in G$에 대한 $\tau(P)$이다.

**(4)** (2)에 의해 $\mathsf{D}_P = G$인 것은 $g = 1$인 것과 같고, $\mathsf{D}_P = \{i_K\}$인 것은 $e_P f_P = 1$인 것과 같다. 뒤의 것은 앞 항목의 (5)의 (i)에 의해 $p$가 완전히 갈라지는 것과 같다.

**(5)** 앞 항목의 (6)에 의해 $g$는 갈라질 때 $2$, 나머지 두 경우에 $1$이다. $|G| = 2$이므로 (2)에 의해 $|\mathsf{D}_P|$는 차례로 $1$과 $2$이다.
:::

## 예시와 반례

:::example[$2$와 $3$에서 본 $\iota(\mathbb{Q})(i)$]
$K = \iota(\mathbb{Q})(i)$이고 $\sigma$가 켤레를 취하는 자기동형이라 합시다. $x = a + bi$($a$, $b$는 정수)이면 $\sigma(x) - x = -2bi$입니다.

- $p = 2$는 분기하고, $2$ 위의 소 아이디얼 $P$에서 $-2bi \in P$입니다. 따라서 $\mathsf{D}_P = \mathsf{I}_P = \{i_K, \sigma\}$입니다.
- $p = 3$은 관성이고 $P = \iota(3)\mathcal{O}_K$입니다. $x = i$에서 $-2i \notin P$이므로 $\mathsf{D}_P = \{i_K, \sigma\}$이지만 $\mathsf{I}_P = \{i_K\}$입니다.
- $p = 5$는 갈라지므로 $\mathsf{D}_P = \{i_K\}$입니다.
:::

:::example[$\iota(\mathbb{Q})(\sqrt{2}, \sqrt{5})$에서 $3$ 위의 분해군]
$K = \iota(\mathbb{Q})(\sqrt{2}, \sqrt{5})$는 $(X^2 - 2)(X^2 - 5)$의 분해체이므로 갈루아 수체입니다. [[number-field|수체]]의 (6)의 (ii)에 의해 $\iota(\mathbb{Q})(\sqrt{2}) \ne \iota(\mathbb{Q})(\sqrt{5})$이므로 $\sqrt{5} \notin \iota(\mathbb{Q})(\sqrt{2})$이고 차수는 $4$입니다. 자기동형은 $\sqrt{2}$와 $\sqrt{5}$의 부호를 바꾸는지로 정해지므로, 네 가지가 모두 나타납니다.

$P$가 $3$ 위의 소 아이디얼이라 합시다. $\sqrt{10} = \sqrt{2}\sqrt{5}$이고 $(\sqrt{10} - 1)(\sqrt{10} + 1) = 9 \in P$이므로 두 인수 가운데 하나가 $P$에 속합니다. 둘 다 속하면 $2 \in P$가 되므로 정확히 하나만 속합니다. $\sigma(\sqrt{10}) = -\sqrt{10}$인 $\sigma$는 두 인수를 부호만 바꾸어 맞바꾸므로 $\sigma(P) \ne P$입니다. 그래서 $\mathsf{D}_P$의 원소는 $i_K$와, $\sqrt{2}$와 $\sqrt{5}$의 부호를 모두 바꾸는 $\rho$ 가운데 있습니다. 한편 $m^2 - 2$가 $3$의 배수인 정수 $m$이 없으므로 $\sqrt{2}$는 $P$를 법으로 어느 정수와도 합동이 아니고, $f_P \ge 2$입니다. (2)에 의해 $|\mathsf{D}_P| \ge 2$이므로 $\mathsf{D}_P = \{i_K, \rho\}$이고 $e_P = 1$, $f_P = 2$, $g = 2$입니다.
:::

:::counterexample[분해군이 전체여도 관성군은 자명할 수 있다]
$\mathsf{D}_P = G$는 $p$ 위의 소 아이디얼이 하나라는 뜻일 뿐, $p$가 분기한다는 뜻이 아닙니다. 위의 $\iota(\mathbb{Q})(i)$에서 $p = 3$이면 $\mathsf{D}_P = G$이지만 $\mathsf{I}_P = \{i_K\}$이고 $3$은 분기하지 않습니다.
:::

## 확인 질문

:::check[$n$이 소수이면 분해군으로 가능한 것은 무엇인가?]
(2)에 의해 $|\mathsf{D}_P|$는 $n$의 약수이므로 $1$이거나 $n$입니다. 곧 $\mathsf{D}_P$는 $\{i_K\}$이거나 $G$입니다. 앞의 것은 $p$가 완전히 갈라질 때이고, 뒤의 것은 $p$ 위의 소 아이디얼이 하나일 때입니다.
:::

:::check[$\sigma(x) - x \in P$를 $\mathcal{O}_K$의 원소 $x$ 전부가 아니라 $P$의 원소에서만 요구하면 어떤 군이 되는가?]
$x \in P$이면 $\sigma(x) - x \in P$인 것은 $\sigma(x) \in P$인 것과 같습니다. 따라서 그 조건은 $\sigma(P) \subseteq P$이고, (1)에 의해 이것은 $\mathsf{D}_P$입니다.
:::
