---
title: 특이 호몰로지의 마이어–비토리스 완전열
title_en: The Mayer–Vietoris Sequence in Singular Homology
aliases: [특이 호몰로지의 마이어–비토리스 완전열, 상대 마이어–비토리스 완전열, singular Mayer–Vietoris sequence, relative Mayer–Vietoris sequence]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10"]
level: grad
summary: 내부가 공간을 덮는 두 부분집합의 호몰로지와 교집합의 호몰로지로 전체의 호몰로지를 잇는 긴 완전열을 모든 위상공간에서 얻는다. 연결 준동형은 순환을 두 조각의 사슬로 나누어 한쪽의 경계를 취하는 것이다. 축약 호몰로지를 쓴 꼴과 두 열린집합에 대한 상대 꼴, 자연성도 증명한다.
requires: [module, singular-simplex-and-chain-complex, singular-homology, relative-singular-homology, direct-sum-of-modules, interior-and-closure, short-exact-sequence-of-chain-complexes, small-singular-chains, long-exact-homology-sequence, exact-sequence-of-modules, chain-map-and-induced-map, five-lemma]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "11 The Eilenberg Steenrod axioms and the locality principle, Theorem 11.5, p. 32; 36 Fundamental class, Theorem 36.3 의 증명, p. 108"
    checked: original
    note: "출처의 α 와 β 가 이 항목의 μ_p 와 ν_p 이고 부호도 같다. 출처도 작은 사슬의 짧은 완전열에서 얻는다. 연결 준동형의 값과 축약 호몰로지의 꼴은 이 정리에 적혀 있지 않다. 108쪽의 증명이 닫힌집합 A, B 의 여집합에 대한 (3)의 열을 'relative Mayer-Vietoris'라 부르며 유도 없이 쓴다."
  - ref: chen-napkin
    loc: "The long exact sequence 장, Short exact sequences and four examples 절, tex/homology/long-exact.tex:55–98; The Mayer-Vietoris sequence 절, tex/homology/long-exact.tex:232–415"
    checked: original
    note: "출처는 열린집합 둘인 경우를 축약 호몰로지의 꼴과 함께 적고, 연결 준동형을 그림으로 따라가는 법을 원에서 보인다. 예시 '원의 1-순환'은 그 계산(285–363 행)과 같은 나누기를 쓴다. 확인 질문 '교집합이 비어 있지 않고 호몰로지가 사라질 때'의 논법은 원 두 개를 한 점에서 붙인 공간의 계산(372–415 행)에서 쓰는 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$는 정수이며 $X$, $Y$는 위상공간이다. 특이 사슬과 부분공간의 사슬을 부분가군으로 보는 약속은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이고, $H_p(X; R)$, $\tilde{H}_p(X; R)$, $[z]$, $f_*$는 [[singular-homology|특이 호몰로지]]의 것, 쌍과 $H_p(X, A; R)$, 상대 순환 $c$의 류 $[c]$는 [[relative-singular-homology|상대 특이 호몰로지]]의 것이다. 직합의 원소 $(\xi, \eta)$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, 내부 $\operatorname{Int} A$는 [[interior-and-closure|내부와 폐포]]의 것이다.

**두 준동형.** $A, B \subseteq X$라 하자. 포함함수 $A \cap B \to A$, $A \cap B \to B$, $A \to X$, $B \to X$가 유도하는 준동형을 차례로 $(i_A)_*$, $(i_B)_*$, $(k_A)_*$, $(k_B)_*$로 쓰고
$$
\begin{aligned}
&\mu_p : H_p(A \cap B; R) \\
&\qquad \to H_p(A; R) \oplus H_p(B; R), \\
&\mu_p(\xi) = \bigl((i_A)_*\xi,\ -(i_B)_*\xi\bigr), \\
&\nu_p : H_p(A; R) \oplus H_p(B; R) \\
&\qquad \to H_p(X; R), \\
&\nu_p(\xi, \eta) = (k_A)_*\xi + (k_B)_*\eta
\end{aligned}
$$
로 둔다.

다음이 성립한다.

1. (마이어–비토리스 완전열) $\operatorname{Int} A \cup \operatorname{Int} B = X$라 하자. $H_p(X; R)$의 모든 원소는 $a \in C_p(A; R)$, $b \in C_p(B; R)$이고 $\partial(a + b) = 0$인 $a$, $b$로 $[a + b]$의 꼴이다. 그런 $a$, $b$마다 $\partial a$는 $A \cap B$의 순환이고 $\delta_p[a + b] = [\partial a]$인 준동형 $\delta_p : H_p(X; R) \to H_{p-1}(A \cap B; R)$가 정확히 하나 있으며,
   $$
   \begin{gathered}
   \cdots \to H_p(A \cap B; R) \\
   \xrightarrow{\ \mu_p\ } H_p(A; R) \oplus H_p(B; R) \\
   \xrightarrow{\ \nu_p\ } H_p(X; R) \\
   \xrightarrow{\ \delta_p\ } H_{p-1}(A \cap B; R) \to \cdots
   \end{gathered}
   $$
   은 모든 자리에서 완전하다.
2. (축약 호몰로지) (1)에서 $A \cap B \ne \emptyset$이면, 네 공간의 $H_p$를 모두 $\tilde{H}_p$로 바꾸고 준동형을 제한한 열도 모든 자리에서 완전하다. 특히 모든 $\tilde{H}_q(A; R)$와 $\tilde{H}_q(B; R)$가 영가군이면 $\delta_p : \tilde{H}_p(X; R) \to \tilde{H}_{p-1}(A \cap B; R)$는 모든 $p$에서 동형사상이다.
3. (상대 꼴) $U$, $V$가 $X$의 열린집합이라 하자. $H_p(X, U \cup V; R)$의 모든 원소는 $\partial c = u + v$, $u \in C_{p-1}(U; R)$, $v \in C_{p-1}(V; R)$인 $c$, $u$, $v$로 $[c]$의 꼴이다. 그런 $c$, $u$, $v$마다 $v$는 쌍 $(X, U \cap V)$의 상대 순환이고 $\delta_p[c] = [v]$인 준동형 $\delta_p : H_p(X, U \cup V; R) \to H_{p-1}(X, U \cap V; R)$가 정확히 하나 있으며,
   $$
   \begin{gathered}
   \cdots \to H_p(X, U \cap V; R) \\
   \to H_p(X, U; R) \oplus H_p(X, V; R) \\
   \to H_p(X, U \cup V; R) \\
   \xrightarrow{\ \delta_p\ } H_{p-1}(X, U \cap V; R) \to \cdots
   \end{gathered}
   $$
   은 모든 자리에서 완전하다. 이름이 없는 두 준동형은 $[c]$를 $([c], -[c])$로, $([c], [d])$를 $[c] + [d]$로 보낸다.
4. (자연성) $f : X \to Y$가 연속이고 $f(A) \subseteq A'$, $f(B) \subseteq B'$이며 $X$의 $A$, $B$와 $Y$의 $A'$, $B'$이 모두 (1)의 가정을 만족하면, $f$가 유도하는 준동형은 두 완전열의 $\mu_p$, $\nu_p$, $\delta_p$와 맞바뀐다. (2)에서도 그렇고, $f(U) \subseteq U'$, $f(V) \subseteq V'$인 열린집합 $U'$, $V'$에 대한 (3)에서도 그렇다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$ an integer and $X$, $Y$ topological spaces.

**Two homomorphisms.** For $A, B \subseteq X$ let $(i_A)_*$, $(i_B)_*$, $(k_A)_*$, $(k_B)_*$ be induced by the inclusions $A \cap B \to A$, $A \cap B \to B$, $A \to X$, $B \to X$, and put $\mu_p : H_p(A \cap B; R) \to H_p(A; R) \oplus H_p(B; R)$, $\mu_p(\xi) = ((i_A)_*\xi, -(i_B)_*\xi)$, and $\nu_p : H_p(A; R) \oplus H_p(B; R) \to H_p(X; R)$, $\nu_p(\xi, \eta) = (k_A)_*\xi + (k_B)_*\eta$.

The following hold.

1. (Mayer–Vietoris sequence) Let $\operatorname{Int} A \cup \operatorname{Int} B = X$. Every element of $H_p(X; R)$ has the form $[a + b]$ with $a \in C_p(A; R)$, $b \in C_p(B; R)$ and $\partial(a + b) = 0$. For such $a$, $b$ the chain $\partial a$ is a cycle of $A \cap B$, there is exactly one homomorphism $\delta_p : H_p(X; R) \to H_{p-1}(A \cap B; R)$ with $\delta_p[a + b] = [\partial a]$, and $\cdots \to H_p(A \cap B; R) \to H_p(A; R) \oplus H_p(B; R) \to H_p(X; R) \to H_{p-1}(A \cap B; R) \to \cdots$ with the maps $\mu_p$, $\nu_p$, $\delta_p$ is exact everywhere.
2. (Reduced homology) If $A \cap B \ne \emptyset$ in (1), the sequence obtained by replacing $H_p$ by $\tilde{H}_p$ for all four spaces and restricting the homomorphisms is exact everywhere. In particular, if all $\tilde{H}_q(A; R)$ and $\tilde{H}_q(B; R)$ are zero, $\delta_p : \tilde{H}_p(X; R) \to \tilde{H}_{p-1}(A \cap B; R)$ is an isomorphism for all $p$.
3. (Relative form) Let $U$, $V$ be open sets of $X$. Every element of $H_p(X, U \cup V; R)$ has the form $[c]$ with $\partial c = u + v$, $u \in C_{p-1}(U; R)$, $v \in C_{p-1}(V; R)$. For such $c$, $u$, $v$ the chain $v$ is a relative cycle of $(X, U \cap V)$, there is exactly one homomorphism $\delta_p : H_p(X, U \cup V; R) \to H_{p-1}(X, U \cap V; R)$ with $\delta_p[c] = [v]$, and $\cdots \to H_p(X, U \cap V; R) \to H_p(X, U; R) \oplus H_p(X, V; R) \to H_p(X, U \cup V; R) \to H_{p-1}(X, U \cap V; R) \to \cdots$ is exact everywhere, where the two unnamed homomorphisms send $[c]$ to $([c], -[c])$ and $([c], [d])$ to $[c] + [d]$.
4. (Naturality) If $f : X \to Y$ is continuous, $f(A) \subseteq A'$, $f(B) \subseteq B'$, and $A$, $B$ in $X$ and $A'$, $B'$ in $Y$ satisfy the hypothesis of (1), the homomorphisms induced by $f$ commute with $\mu_p$, $\nu_p$, $\delta_p$ of the two sequences. The same holds in (2), and in (3) for open sets $U'$, $V'$ with $f(U) \subseteq U'$, $f(V) \subseteq V'$.
:::

## 직관

공간을 두 조각으로 덮으면, 전체의 순환은 조각의 순환에서 오거나 두 조각에 걸친 순환입니다. 걸친 순환은 잘게 나누어 $A$에 든 부분 $a$와 $B$에 든 부분 $b$로 가를 수 있습니다. $a$는 혼자서는 닫혀 있지 않고, 그 둘레 $\partial a$는 $b$의 둘레와 맞붙어 있으므로 $A \cap B$에 놓입니다. 이 이음매가 $\delta$의 값입니다. 이음매를 $A$ 안에서도 $B$ 안에서도 메울 수 있는 순환만 전체에서 새 순환을 만듭니다.

단체 복합체의 [[mayer-vietoris-sequence|마이어–비토리스 완전열]]에서는 단체가 처음부터 두 부분 복합체 가운데 하나에 들었으므로 나누는 일이 필요 없었습니다. 여기서는 [[small-singular-chains|작은 특이 사슬 정리]]가 그 자리를 채웁니다. 부호는 단체의 경우와 같습니다.

(3)은 $X$를 고정하고 지우는 부분을 바꿉니다. 교집합을 지운 것, 하나씩 지운 것, 합집합을 지운 것을 잇습니다. 닫힌집합 $K = X - U$, $L = X - V$의 말로 하면 $K \cup L$ 둘레의 정보를 $K$ 둘레와 $L$ 둘레와 $K \cap L$ 둘레의 정보로 가르는 도구입니다.

## 증명

:::idea
세 경우 모두 사슬 복합체의 짧은 완전열 하나를 적고, 그 끝에 있는 작은 사슬의 복합체를 진짜 복합체로 바꾼다.
:::

:::hint
(3)에서는 $C(X; R)/(C(U; R) + C(V; R))$의 호몰로지를 $H_p(X, U \cup V; R)$와 견주어야 합니다. 공간 $U \cup V$에서 작은 특이 사슬 정리를 써 보십시오.
:::

:::proof
계수 $R$를 적지 않고 $C(X)$로 쓴다.

**(1).** $c \in C_p(A \cap B)$를 $(c, -c)$로, $(a, b) \in C_p(A) \oplus C_p(B)$를 $a + b$로 보내는 사슬 사상으로
$$
\begin{gathered}
0 \to C(A \cap B) \to C(A) \oplus C(B) \\
\to C(A) + C(B) \to 0
\end{gathered}
$$
을 만든다. 첫째는 단사, 둘째는 전사이고, $a + b = 0$이면 $a = -b \in C_p(A) \cap C_p(B) = C_p(A \cap B)$이므로 가운데에서 완전하다([[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 (5)). 따라서 이것은 [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]이다. [[small-singular-chains|작은 특이 사슬 정리]]의 (5)에 의해 $H_p(C(A) + C(B)) \to H_p(X; R)$는 동형사상이고, [[long-exact-homology-sequence|긴 완전열과 연결 준동형]]의 (2)–(4)에서 얻은 완전열에서 이 동형사상으로 셋째 자리를 바꾼다([[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 (5)). 둘째 자리는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (7)에 의해 $H_p(A; R) \oplus H_p(B; R)$이고, 준동형은 $\mu_p$와 $\nu_p$가 된다.

첫 문장은 위의 동형사상이 전사라는 말이다. $\partial(a + b) = 0$이면 $\partial a = -\partial b \in C_{p-1}(A \cap B)$이고 $\partial\partial a = 0$이다. $\partial(a, b) = (\partial a, -\partial a)$이므로 $((a, b), \partial a)$는 $a + b$의 연결 쌍이고, 긴 완전열과 연결 준동형의 (1)의 (iii)에 의해 $\delta_p[a + b] = [\partial a]$이다. 모든 원소가 $[a + b]$의 꼴이므로 이런 준동형은 하나뿐이다.

**(2).** $A \cap B \ne \emptyset$이면 네 공간이 모두 공집합이 아니다. 특이 $0$-단체는 모두 $A$나 $B$에 들므로 $0$차에서 $C_0(A) + C_0(B) = C_0(X)$이다. (1)의 짧은 완전열의 $-1$차에
$$
0 \to R \to R \oplus R \to R \to 0
$$
을 놓고, $0$차에서 $-1$차로 가는 경계 사상을 $\varepsilon$, $(\varepsilon, \varepsilon)$, $\varepsilon$으로 둔다. $R$의 준동형은 $r$을 $(r, -r)$로, $(r, s)$를 $r + s$로 보내는 것이고 이 열은 완전하다(가군의 완전열과 짧은 완전열의 (6)). $\varepsilon$은 사슬의 계수의 합이므로 세로와 가로가 맞바뀌고, 다시 짧은 완전열을 얻는다. 셋째 복합체의 호몰로지는 $p \ne 0$이면 $H_p(C(A) + C(B))$이고, $0$차에서는 $\operatorname{Ker}\varepsilon$을 $C_1(A) + C_1(B)$의 경계로 나눈 것이다. (1)의 동형사상 $H_0(C(A) + C(B)) \to H_0(X; R)$는 $C_0(X)$의 항등함수가 유도하는 것이므로 두 경계 가군이 같고, 따라서 $0$차는 $\tilde{H}_0(X; R)$이다. 나머지는 (1)과 같다. 뒤의 말은 긴 완전열과 연결 준동형의 (6)의 (i)이다.

**(3).** $c + C_p(U \cap V)$를 $(c + C_p(U), -c + C_p(V))$로, $(c + C_p(U), d + C_p(V))$를 $c + d + C_p(U) + C_p(V)$로 보내는 사슬 사상으로
$$
\begin{gathered}
0 \to \frac{C(X)}{C(U \cap V)} \to \frac{C(X)}{C(U)} \oplus \frac{C(X)}{C(V)} \\
\to \frac{C(X)}{C(U) + C(V)} \to 0
\end{gathered}
$$
을 만든다. $c \in C_p(U) \cap C_p(V) = C_p(U \cap V)$이면 첫째의 값이 영원이고 거꾸로도 그러하므로 첫째는 뜻이 있고 단사이다. 둘째는 전사이고 두 사상의 합성은 영이다. $c + d = u + v$이고 $u \in C_p(U)$, $v \in C_p(V)$이면 $e = c - u = v - d$로 둘 때 $e + C_p(U) = c + C_p(U)$, $-e + C_p(V) = d + C_p(V)$이므로 가운데에서 완전하다.

이제 셋째 복합체를 보자. $C(U) + C(V) \subseteq C(U \cup V)$이므로 짧은 완전열
$$
\begin{gathered}
0 \to C(U) + C(V) \to C(X) \\
\to C(X)/(C(U) + C(V)) \to 0
\end{gathered}
$$
에서 $0 \to C(U \cup V) \to C(X) \to C(X, U \cup V) \to 0$으로 가는 사슬 사상이 있다. $U$와 $V$는 공간 $U \cup V$의 열린집합이고 그 합집합이 전체이므로, 작은 특이 사슬 정리의 (5)에 의해 첫 자리의 사상은 호몰로지의 동형사상을 유도한다. 가운데는 항등이므로, 긴 완전열 사이의 사상에 [[five-lemma|다섯 보조정리]]의 (3)을 쓰면 $C(X)/(C(U) + C(V)) \to C(X, U \cup V)$도 모든 차수의 호몰로지에서 동형사상을 유도한다. 이 동형사상으로 셋째 자리를 바꾸면 구하는 완전열이 된다.

$c$의 잉여류가 셋째 복합체의 순환인 것은 $\partial c \in C_{p-1}(U) + C_{p-1}(V)$인 것이므로 첫 문장이 성립한다. $\partial c = u + v$이면 $\partial v = -\partial u \in C_{p-2}(U) \cap C_{p-2}(V) = C_{p-2}(U \cap V)$이므로 $v$는 상대 순환이다. $(c + C_p(U), 0)$은 $c$의 류로 가고, 그 경계는 $(v + C_{p-1}(U), 0) = (v + C_{p-1}(U), -v + C_{p-1}(V))$, 곧 $v$의 류의 상이다. 그러므로 $\delta_p[c] = [v]$이다.

**(4).** $f_\sharp$은 $C(A)$, $C(B)$, $C(A \cap B)$를 $C(A')$, $C(B')$, $C(A' \cap B')$으로 보내고, 세 짧은 완전열의 사상과 모두 맞바뀐다. 긴 완전열과 연결 준동형의 (5)를 쓴다.
:::

## 예시와 반례

:::example[원의 1-순환]
$X = \mathbb{S}^1$에서 점 $(0, -1)$을 뺀 것을 $A$, 점 $(0, 1)$을 뺀 것을 $B$라 합시다. 점 $x = (1, 0)$과 $y = (-1, 0)$은 $A \cap B$의 서로 다른 경로 성분에 듭니다. $a$를 $y$에서 위쪽 반원을 따라 $x$로 가는 경로의 $1$-단체, $b$를 $x$에서 아래쪽 반원을 따라 $y$로 가는 경로의 $1$-단체라 하면 $\partial(a + b) = (x - y) + (y - x) = 0$입니다. $\delta_1[a + b] = [\partial a] = [x] - [y]$는 $H_0(A \cap B; R)$의 영원이 아니므로, 원을 한 바퀴 도는 순환 $a + b$는 경계가 아닙니다.
:::

:::example[직선에서 두 점을 뺀 쌍]
$X = \mathbb{R}$, $U = \mathbb{R} - \{0\}$, $V = \mathbb{R} - \{1\}$이면 $U \cup V = \mathbb{R}$이고 $H_p(\mathbb{R}, \mathbb{R}; R)$는 모두 영가군입니다. (3)에 의해
$$
\begin{aligned}
&H_p(\mathbb{R}, \mathbb{R} - \{0, 1\}; R) \\
&\cong H_p(\mathbb{R}, \mathbb{R} - \{0\}; R) \\
&\quad \oplus H_p(\mathbb{R}, \mathbb{R} - \{1\}; R)
\end{aligned}
$$
입니다. 두 점을 지운 쌍의 정보는 점 하나씩의 정보를 모은 것입니다.
:::

:::counterexample[내부가 덮지 않을 때]
$X = [0, 1]$, $A = \{0\}$, $B = (0, 1]$이면 $A \cup B = X$이지만 $\operatorname{Int} A = \emptyset$입니다. (1)의 열이 완전하다면 $A \cap B = \emptyset$이므로 $\nu_0 : H_0(A; R) \oplus H_0(B; R) \to H_0(X; R)$가 동형사상이어야 합니다. 왼쪽은 $R \oplus R$와 동형이고 $\nu_0([0], -[1]) = [0] - [1] = 0$이므로 그렇지 않습니다.
:::

## 확인 질문

:::check[교집합이 비어 있지 않고 호몰로지가 사라질 때]
(1)의 가정에서 $A \cap B$가 공집합이 아니고 모든 $\tilde{H}_q(A \cap B; R)$가 영가군이면 $\tilde{H}_p(X; R)$는 무엇입니까?

---

$\tilde{H}_p(A; R) \oplus \tilde{H}_p(B; R)$와 동형입니다. (2)의 열에서 $\nu_p$의 양옆이 영가군이므로 $\nu_p$가 동형사상입니다. $H_0$에서는 그렇지 않습니다. 세 공간이 모두 경로연결이면 $H_0(X; R) \cong R$이지만 $H_0(A; R) \oplus H_0(B; R) \cong R \oplus R$입니다.
:::

:::check[두 조각의 이름을 바꾸면]
$A$와 $B$를 맞바꾸면 $\delta_p$는 어떻게 됩니까?

---

부호가 바뀝니다. 같은 순환 $a + b$에서 새 값은 $[\partial b]$이고 $\partial b = -\partial a$입니다. 그래서 $\delta_p$의 값을 적을 때는 어느 조각의 경계를 취했는지 밝혀야 합니다.
:::
