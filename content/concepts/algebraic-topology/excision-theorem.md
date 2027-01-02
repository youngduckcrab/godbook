---
title: 절제 정리
title_en: The Excision Theorem
aliases: [절제 정리, 절제, 잘라내기, excision, excision theorem]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10"]
level: grad
summary: 부분공간 A의 안쪽에 있는 집합 Z를 X와 A에서 함께 지워도 상대 특이 호몰로지는 바뀌지 않는다. 내부가 공간을 덮는 두 부분집합에 대한 꼴, 변형 수축되는 열린 근방을 거치는 꼴, 닫힌집합의 근방만 보아도 된다는 꼴을 함께 증명한다.
requires: [module, relative-singular-homology, singular-homology, interior-and-closure, deformation-retraction, singular-simplex-and-chain-complex, second-and-third-isomorphism-theorems-for-modules, small-singular-chains, chain-map-and-induced-map, homotopy-invariance-of-singular-homology]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "10 Excision and applications, Definition 10.1–Corollary 10.3, pp. 27–28; 11 The Eilenberg Steenrod axioms and the locality principle, pp. 31–32"
    checked: original
    note: "출처의 Theorem 10.2 가 (1)이고, 31–32쪽의 유도가 (2)의 증명이다. Corollary 10.3 은 A 를 한 점으로 뭉갠 공간과의 비교이고, 그 증명 안에서 (3)의 두 동형을 쓴다. 이 항목은 몫공간을 쓰지 않고 그 두 동형만 적는다."
  - ref: chen-napkin
    loc: "Excision and relative homology 장, Excision 절, Theorem [Excision], tex/homology/excision.tex:288–300; The category of pairs 절의 끝 연습문제, tex/homology/excision.tex:278–283; Invariance of dimension 절, tex/homology/excision.tex:464–473; Excision 절, Theorem [Relative homology ⟹ quotient space]의 증명, tex/homology/excision.tex:348–394"
    checked: original
    note: "출처는 절제 정리를 증명 없이 적는다. (3)의 첫 동형이 연습문제의 내용이고, (4)는 K 가 한 점일 때 국소 호몰로지의 정의 뒤에 적혀 있다. 몫공간과 비교하는 정리의 증명(348–394 행)도 (3)의 두 동형을 거친다."
  - ref: isabelle-hol-homology
    loc: "Simplices.thy:2675 (excised_chain_exists); Homology_Groups.thy:1073 (homology_excision_axiom)"
    checked: original
    note: "1073 행이 (1)이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$는 정수이며 $X$는 위상공간이다. 쌍과 그 포함함수, $H_p(X, A; R)$, 쌍의 사상이 유도하는 준동형은 [[relative-singular-homology|상대 특이 호몰로지]]의 것이고, $H_q(A; R)$는 [[singular-homology|특이 호몰로지]]의 것이다. 내부 $\operatorname{Int}$와 폐포 $\overline{Z}$는 $X$에서의 것으로 [[interior-and-closure|내부와 폐포]]의 것이고, 변형 수축은 [[deformation-retraction|변형 수축]]의 것이다.

다음이 성립한다. 아래의 준동형은 모두 쌍의 포함함수가 유도하는 것이다.

1. (절제 정리) $Z \subseteq A \subseteq X$이고 $\overline{Z} \subseteq \operatorname{Int} A$이면 모든 $p$에서
   $$
   \begin{aligned}
   &H_p(X - Z, A - Z; R) \\
   &\to H_p(X, A; R)
   \end{aligned}
   $$
   는 동형사상이다.
2. (두 조각) $A, B \subseteq X$이고 $\operatorname{Int} A \cup \operatorname{Int} B = X$이면 모든 $p$에서
   $$
   H_p(B, A \cap B; R) \to H_p(X, A; R)
   $$
   는 동형사상이다.
3. (열린 근방을 거치기) $A \subseteq V \subseteq X$이고 포함함수 $A \to V$가 모든 $q$에서 동형사상 $H_q(A; R) \to H_q(V; R)$를 유도한다고 하자. $V$가 $A$로 변형 수축되면 그렇다. 그러면 모든 $p$에서
   $$
   H_p(X, A; R) \to H_p(X, V; R)
   $$
   는 동형사상이다. 더하여 $A$가 닫힌집합이고 $V$가 열린집합이면
   $$
   \begin{aligned}
   &H_p(X - A, V - A; R) \\
   &\to H_p(X, V; R)
   \end{aligned}
   $$
   도 동형사상이다.
4. (근방만 보기) $K$가 $X$의 닫힌집합이고 $W$가 $K \subseteq W$인 $X$의 열린집합이면 모든 $p$에서
   $$
   \begin{aligned}
   &H_p(W, W - K; R) \\
   &\to H_p(X, X - K; R)
   \end{aligned}
   $$
   는 동형사상이다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$ an integer and $X$ a topological space. Interiors and closures are taken in $X$, and all homomorphisms below are induced by inclusions of pairs.

1. (Excision) If $Z \subseteq A \subseteq X$ and $\overline{Z} \subseteq \operatorname{Int} A$, then $H_p(X - Z, A - Z; R) \to H_p(X, A; R)$ is an isomorphism for all $p$.
2. (Two pieces) If $A, B \subseteq X$ and $\operatorname{Int} A \cup \operatorname{Int} B = X$, then $H_p(B, A \cap B; R) \to H_p(X, A; R)$ is an isomorphism for all $p$.
3. (Passing through an open neighbourhood) Let $A \subseteq V \subseteq X$ and suppose the inclusion $A \to V$ induces isomorphisms $H_q(A; R) \to H_q(V; R)$ for all $q$; this holds if $V$ deformation retracts onto $A$. Then $H_p(X, A; R) \to H_p(X, V; R)$ is an isomorphism for all $p$. If moreover $A$ is closed and $V$ is open, $H_p(X - A, V - A; R) \to H_p(X, V; R)$ is an isomorphism as well.
4. (Looking only at a neighbourhood) If $K$ is closed in $X$ and $W$ is an open set of $X$ with $K \subseteq W$, then $H_p(W, W - K; R) \to H_p(X, X - K; R)$ is an isomorphism for all $p$.
:::

## 직관

상대 호몰로지는 $A$ 안의 사슬을 없는 셈 칩니다. 그러면 $A$의 깊숙한 곳은 아예 지워도 될 것 같습니다. 문제는 $A$의 안팎에 걸친 큰 단체입니다. 지우려는 $Z$를 지나면서 $A$ 밖으로도 나가는 단체는 지울 수도 남길 수도 없습니다. 잘게 나누면 이런 단체가 없어집니다. $Z$의 폐포가 $A$의 내부에 있으므로 $Z$와 $A$의 바깥 사이에 틈이 있고, 충분히 작은 단체는 $Z$에 닿으면 $A$ 안에 머뭅니다. [[small-singular-chains|작은 특이 사슬 정리]]가 이 말을 증명합니다.

(4)는 상대 호몰로지가 국소적인 정보를 담는 까닭입니다. $H_p(X, X - K; R)$는 $K$ 밖에서 일어나는 일을 무시하므로 $K$ 둘레의 열린집합 하나만 보고도 정해집니다. $K$가 한 점이면 공간이 그 점 둘레에서 어떻게 생겼는지를 재는 가군이 됩니다.

(3)은 $A$가 닫힌집합이지만 열린집합은 아니어서 $Z = A$로 지울 수 없을 때의 방법입니다. $A$를 조금 부풀린 $V$로 바꾸고, 부푼 부분 덕분에 $A$를 통째로 지웁니다.

## 증명

:::idea
(2)는 대수이다. $C(B)/C(A \cap B)$는 $(C(A) + C(B))/C(A)$와 같고, 뒤의 것은 작은 사슬만으로 만든 상대 사슬이다. (1)은 $B = X - Z$인 경우, (4)는 $Z = X - W$인 경우이다.
:::

:::hint
$\overline{Z} \subseteq \operatorname{Int} A$를 $B = X - Z$의 내부에 대한 말로 바꾸어 보십시오.
:::

:::proof
**(2).** $C(A; R) \cap C(B; R) = C(A \cap B; R)$이다([[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 (5)). [[second-and-third-isomorphism-theorems-for-modules|가군의 제2·제3 동형 정리]]의 (2)에 의해 $c + C_p(A \cap B; R)$를 $c + C_p(A; R)$로 보내는 함수
$$
\begin{aligned}
&\frac{C_p(B; R)}{C_p(A \cap B; R)} \\
&\to \frac{C_p(A; R) + C_p(B; R)}{C_p(A; R)}
\end{aligned}
$$
는 동형사상이고, 경계 사상과 맞바뀌므로 사슬 동형사상이다. 이것을 [[small-singular-chains|작은 특이 사슬 정리]]의 (5)의 $(C(A; R) + C(B; R))/C(A; R) \to C(X, A; R)$와 합성하면 포함함수 $(B, A \cap B) \to (X, A)$가 주는 사슬 사상이 된다. 두 사슬 사상이 모두 호몰로지의 동형사상을 유도하므로([[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (5)) 합성도 그렇다.

**(1).** $B = X - Z$로 두면 내부와 폐포의 (6)에 의해 $\operatorname{Int} B = X - \overline{Z}$이다. $\overline{Z} \subseteq \operatorname{Int} A$이므로 $\operatorname{Int} A \cup \operatorname{Int} B = X$이고, $A \cap B = A - Z$이다. (2)를 쓴다.

**(3).** $V$가 $A$로 변형 수축되면 [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (3)의 (ii)에 의해 가정이 성립한다. 가정이 성립하면 쌍 $(V, A)$의 긴 완전열에서 $H_q(A; R) \to H_q(V; R)$와 $H_{q-1}(A; R) \to H_{q-1}(V; R)$가 동형사상이므로 모든 $H_q(V, A; R)$는 영가군이다(상대 특이 호몰로지의 (2)). 세 쌍 $A \subseteq V \subseteq X$의 긴 완전열(그 (4))에서 $H_p(X, A; R) \to H_p(X, V; R)$의 양옆이 $H_p(V, A; R)$와 $H_{p-1}(V, A; R)$이므로 이 준동형은 동형사상이다.

$A$가 닫혀 있고 $V$가 열려 있으면 $\overline{A} = A \subseteq V = \operatorname{Int} V$이므로, (1)을 $A$의 자리에 $V$, $Z$의 자리에 $A$를 놓고 쓴다.

**(4).** $Z = X - W$는 닫힌집합이고 $X - K$는 열린집합이며 $K \subseteq W$이므로 $\overline{Z} = X - W \subseteq X - K = \operatorname{Int}(X - K)$이다. $X - Z = W$, $(X - K) - Z = W - K$이므로 (1)을 $A = X - K$에 쓴다.
:::

## 예시와 반례

:::example[직선에서 한 점 둘레]
$X = \mathbb{R}$, $K = \{0\}$, $W = (-1, 1)$이면 (4)에 의해 $H_p(W, W - \{0\}; R) \cong H_p(\mathbb{R}, \mathbb{R} - \{0\}; R)$입니다. $\mathbb{R}$는 볼록하여 축약 호몰로지가 모두 $0$이므로 [[relative-singular-homology|상대 특이 호몰로지]]의 (5)의 (ii)에 의해 오른쪽은 $\tilde{H}_{p-1}(\mathbb{R} - \{0\}; R)$와 동형입니다. $\mathbb{R} - \{0\}$은 볼록한 두 열린집합의 서로소인 합집합이므로 $p = 1$에서 $R$이고 나머지는 영가군입니다. 구간 $W$의 길이는 결과에 나타나지 않습니다.
:::

:::counterexample[폐포가 내부에 들지 않을 때]
$X = [0, 1]$, $A = Z = \{0\}$이라 합시다. $\overline{Z} = \{0\}$이고 $\operatorname{Int} A = \emptyset$이므로 (1)의 가정이 깨집니다. $X$가 경로연결이고 $A \ne \emptyset$이므로 $H_0(X, A; R)$는 영가군입니다. 그런데 $A - Z = \emptyset$이어서 $H_0(X - Z, A - Z; R) \cong H_0((0, 1]; R) \cong R$입니다. $0$을 지우자 점을 $A$로 끌고 갈 길이 끊겼습니다.
:::

:::counterexample[절대 호몰로지에서는 성립하지 않는다]
$X = A = \mathbb{R}$이고 $Z = \{0\}$이면 (1)의 가정이 성립하고, $H_0(X - Z, A - Z; R)$와 $H_0(X, A; R)$는 모두 영가군입니다. 그러나 $H_0(X - Z; R) \cong R \oplus R$이고 $H_0(X; R) \cong R$이므로 상대가 아닌 호몰로지는 달라집니다.
:::

## 확인 질문

:::check[지울 것이 없을 때와 모두 지울 때]
$Z = \emptyset$일 때와 $A = X$, $Z = X$일 때 (1)은 무엇을 말합니까?

---

$Z = \emptyset$이면 항등함수가 동형사상이라는 말입니다. $A = Z = X$이면 $\overline{Z} = X = \operatorname{Int} A$이므로 가정이 성립하고, $H_p(\emptyset, \emptyset; R)$와 $H_p(X, X; R)$가 모두 영가군이라는 말입니다.
:::

:::check[두 점 둘레]
$x$, $y$가 $\mathbb{R}$의 서로 다른 점이면 $H_1(\mathbb{R}, \mathbb{R} - \{x, y\}; R)$는 무엇입니까?

---

$R \oplus R$와 동형입니다. 상대 특이 호몰로지의 (5)의 (ii)에 의해 $\tilde{H}_0(\mathbb{R} - \{x, y\}; R)$와 동형이고, 경로 성분이 셋이므로 이것은 $R^3$에서 계수의 합이 $0$인 것 전체입니다. (4)로 보면 $x$ 둘레의 구간과 $y$ 둘레의 구간을 서로소로 잡아 그 합집합만 보아도 되고, 두 구간이 $R$를 하나씩 줍니다.
:::
