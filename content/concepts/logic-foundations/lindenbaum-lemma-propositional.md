---
title: 린덴바움 보조정리
title_en: Lindenbaum's Lemma
aliases: [린덴바움의 보조정리, 린덴바움 보조정리 (명제 논리), Lindenbaum's lemma, Lindenbaum lemma]
kind: lemma
field: logic-foundations
msc: ["03B05"]
level: undergrad
summary: 무모순인 명제 논리식의 집합은 완전한 무모순 집합으로 넓힐 수 있다. 논리식을 자연수로 번호 매긴 열을 따라 차례로 논리식이나 그 부정을 더해 가는 증가하는 집합열을 재귀 정리로 정하고, 증가하는 집합열의 합집합에 든 유한집합은 한 항에 든다는 것과 도출의 유한성으로 합집합이 무모순임을 보인다. 선택 공리를 쓰지 않는다.
requires: [truth-assignment, derivability-and-consistency, structural-properties-of-derivability, consistency-and-derivability, complete-consistent-set-propositional, propositional-formula, countably-infinite-set, injective-surjective-bijective, recursion-theorem, sequence-of-sets, power-set, set-operations, subset, finite-set, adding-or-removing-an-element, mathematical-induction, well-ordering-principle]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Lindenbaum's Lemma 절, Lemma lem:lindenbaum 과 그 증명, content/first-order-logic/completeness/lindenbaums-lemma.tex:13–97; Completeness of Propositional Logic 절, Theorem thm:completeness 의 증명, content/propositional-logic/syntax-and-semantics/completeness.tex:59–92; 양상 논리 장의 Lindenbaum's Lemma 절, Theorem thm:lindenbaum 과 그 증명, content/normal-modal-logic/completeness/lindenbaums-lemma.tex:11–85"
    checked: original
    note: "(4)는 출처 lindenbaums-lemma.tex 의 Lemma lem:lindenbaum(27–31행, FOL 태그를 끈 명제판)이고, (3)의 구성은 출처 증명(33–97행)의 구성과 같다. 출처는 논리식의 나열 A_0, A_1, … 과 Γ_0 = Γ 에서 시작하고, 이 항목은 전단사 e : ℕ → Frm 과 Γ_1 = Γ 에서 시작해 e(n) 을 n번째 단계에서 판정한다. 출처의 명제 논리 장 completeness.tex:59–92 는 같은 구성을 완전성 정리의 증명 안에서 'recursively define' 한다고 적고(62행), 거기서는 'complete' 대신 'maximal'(같은 파일 13–18행의 극대 무모순)을 얻는다고 적는다. 이 항목은 그 재귀를 재귀 정리를 X = 𝒫(Frm) 에 써서 정한다. 출처의 증명은 합집합이 무모순임을 보일 때 유한 부분집합 Γ′ 의 원소마다 Γ_i 를 잡고 'Let n be the largest of these' 라고 하는데, Γ′ = ∅ 이면 그런 i 가 없다. 이 항목은 그 부분을 (1)로 떼어 원소의 개수에 대한 귀납으로 증명하고 Δ = ∅ 인 경우를 포함했다. (2)는 출처 증명의 같은 단계를 집합열의 진술로 떼어 낸 것이다. 출처의 양상 논리 장 normal-modal-logic/completeness/lindenbaums-lemma.tex 의 Theorem thm:lindenbaum(21–24행)과 그 증명(26–85행)은 Σ-무모순(Σ 는 양상 논리의 체계)에 대해 같은 구성을 하고, 나열에 같은 논리식이 여러 번 나와도 된다고 적으며('repetitions are allowed'), 'Let n be the largest of these' 의 단계와 Δ_n ⊆ Δ_m (n ≤ m) 을 적는다. (3)의 증명에서 완전함에 쓰는 것은 e 가 전사라는 것뿐이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 재귀 정의·Kikyo 원문 대조, 색칠 정리 증명의 통독과 선택을 쓰지 않음, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
논리식과 $\mathrm{Frm}$은 [[propositional-formula|명제 논리식]]의 것이고, $\vdash$, 무모순인 집합과 모순인 집합은 [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 것이다. 완전한 집합과 완전한 무모순 집합은 [[complete-consistent-set-propositional|완전한 무모순 집합]]의 것이다. 집합열, 증가하는 집합열과 $\bigcup_{n=1}^{\infty} A_n$은 [[sequence-of-sets|집합열]]의 것이고, 유한집합은 [[finite-set]]의 것이다.

다음이 성립한다.

1. (유한집합은 한 항에 든다) $X$가 집합이고 $(A_n)$이 $X$의 증가하는 집합열이며 $\Delta$가 $\bigcup_{n=1}^{\infty} A_n$의 부분집합인 유한집합이면, 자연수 $N$이 있어 $N \le m$인 모든 자연수 $m$에서 $\Delta \subseteq A_m$이다.
2. (무모순 집합의 증가열) $(\Gamma_n)$이 $\mathrm{Frm}$의 증가하는 집합열이고 모든 $\Gamma_n$이 무모순이면 $\bigcup_{n=1}^{\infty} \Gamma_n$은 무모순이다.
3. (구성) $\Gamma \subseteq \mathrm{Frm}$이 무모순이고 $e : \mathbb{N} \to \mathrm{Frm}$이 전단사라 하자. $\mathrm{Frm}$의 집합열 $(\Gamma_n)$을 [[recursion-theorem|재귀 정리]]로 다음과 같이 정한다. $\Gamma_1 = \Gamma$이고, 모든 자연수 $n$에서 $\Gamma_n \cup \{e(n)\}$이 무모순이면 $\Gamma_{n+1} = \Gamma_n \cup \{e(n)\}$, 그렇지 않으면 $\Gamma_{n+1} = \Gamma_n \cup \{\neg e(n)\}$이다. 또 $\Gamma^* = \bigcup_{n=1}^{\infty} \Gamma_n$으로 둔다. 그러면 다음이 성립한다.
   - (i) $(\Gamma_n)$은 증가하고, 모든 $\Gamma_n$은 $\Gamma$를 포함하는 무모순인 집합이다.
   - (ii) 모든 자연수 $n$에서 $e(n) \in \Gamma_{n+1}$이거나 $\neg e(n) \in \Gamma_{n+1}$이다.
   - (iii) $\Gamma^*$는 $\Gamma \subseteq \Gamma^*$인 완전한 무모순 집합이다.
4. (린덴바움 보조정리) $\Gamma \subseteq \mathrm{Frm}$이 무모순이면 $\Gamma \subseteq \Gamma^*$인 완전한 무모순 집합 $\Gamma^*$가 있다.
:::

:::english
1. If $X$ is a set, $(A_n)$ is an increasing sequence of subsets of $X$, and $\Delta$ is a finite subset of $\bigcup_{n=1}^{\infty} A_n$, then there is a natural number $N$ such that $\Delta \subseteq A_m$ for every natural number $m \ge N$.
2. If $(\Gamma_n)$ is an increasing sequence of subsets of $\mathrm{Frm}$ and every $\Gamma_n$ is consistent, then $\bigcup_{n=1}^{\infty} \Gamma_n$ is consistent.
3. Let $\Gamma \subseteq \mathrm{Frm}$ be consistent and let $e : \mathbb{N} \to \mathrm{Frm}$ be a bijection. Define $(\Gamma_n)$ by the recursion theorem: $\Gamma_1 = \Gamma$, and $\Gamma_{n+1} = \Gamma_n \cup \{e(n)\}$ if this set is consistent, $\Gamma_{n+1} = \Gamma_n \cup \{\neg e(n)\}$ otherwise. Let $\Gamma^* = \bigcup_{n=1}^{\infty} \Gamma_n$. Then (i) $(\Gamma_n)$ is increasing and every $\Gamma_n$ is a consistent set containing $\Gamma$; (ii) for every $n$, $e(n) \in \Gamma_{n+1}$ or $\neg e(n) \in \Gamma_{n+1}$; (iii) $\Gamma^*$ is a complete consistent set with $\Gamma \subseteq \Gamma^*$.
4. (Lindenbaum's lemma) Every consistent $\Gamma \subseteq \mathrm{Frm}$ is contained in some complete consistent set $\Gamma^*$.
:::

## 직관

무모순인 집합 $\Gamma$는 몇몇 물음에만 답한 답안지입니다. 린덴바움 보조정리는 이 답안지의 빈칸을 어긋남 없이 모두 채울 수 있다는 것입니다.

채우는 방법은 단순합니다. 논리식에 $e(1), e(2), e(3), \dots$으로 번호를 매기고, $n$번째 단계에서 $e(n)$을 더해도 어긋나지 않으면 $e(n)$을, 어긋나면 $\neg e(n)$을 더합니다. [[consistency-and-derivability|무모순과 도출 가능성의 관계]]의 (6)이 둘 가운데 하나는 어긋나지 않는다는 것을 보장하므로, 단계마다 무모순이 유지됩니다. 모든 논리식이 어느 단계에서 한 번은 물어지므로, 끝까지 모은 $\Gamma^*$는 모든 물음에 답합니다.

남는 걱정은 무한히 많은 단계를 모은 $\Gamma^*$가 무모순인가입니다. 여기서 도출의 유한성이 쓰입니다. $\Gamma^*$에서 $\bot$이 도출된다면 그 도출은 유한 개의 가정만 쓰고, 유한 개의 가정은 (1)에 의해 어느 한 단계 $\Gamma_N$에 모두 들어 있습니다. 그러면 $\Gamma_N$에서 $\bot$이 도출되어 단계마다 무모순이라는 것과 어긋납니다.

이 증명은 단계마다 고르는 일이 없습니다. 번호 매김 $e$는 처음에 하나를 잡아 두고, 각 단계의 결정은 "$\Gamma_n \cup \{e(n)\}$이 무모순인가"라는 물음의 답으로 정해집니다.

## 증명

:::idea
번호 매김을 따라 논리식이나 그 부정을 하나씩 더하는 집합열을 재귀 정리로 정하고, 합집합이 완전하다는 것은 모든 논리식이 번호를 갖는다는 것으로, 무모순이라는 것은 유한한 도출이 한 단계 안에서 일어난다는 것으로 보인다.
:::

:::hint
(1)은 $\Delta$의 원소의 개수에 대한 귀납이다. 원소 하나 $a$를 빼면 남은 집합에는 귀납 가정의 $N'$이 있고, $a$는 어떤 $A_K$에 든다. 두 수 가운데 큰 쪽을 $N$으로 잡는다. (2)는 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (5)와 (2)이다.
:::

:::proof
아래에서 "구조 (k)"는 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (k), "무모순 (k)"는 [[consistency-and-derivability|무모순과 도출 가능성의 관계]]의 (k)를 뜻한다. 정수의 순서에 관해서는 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8)을 쓴다.

**(1)** $0$ 이상인 정수 $k$마다 명제 $S_k$를 "$\bigcup_{n=1}^{\infty} A_n$의 부분집합으로서 원소를 $k$개 갖는 $\Delta$마다, 자연수 $N$이 있어 $N \le m$인 모든 자연수 $m$에서 $\Delta \subseteq A_m$이다"로 두고, 시작점이 $0$인 [[mathematical-induction|수학적 귀납법]]으로 모든 $S_k$를 보인다. 유한집합은 어떤 $k \ge 0$에 대해 원소를 $k$개 가지므로([[finite-set]]) 이것으로 (1)이 따른다.

$S_0$: 원소를 $0$개 갖는 집합은 $\emptyset$뿐이고([[finite-set]]의 (F2)), $N = 1$로 두면 모든 $m$에서 $\emptyset \subseteq A_m$이다.

$S_k$에서 $S_{k+1}$: $\Delta$가 $\bigcup_{n=1}^{\infty} A_n$의 부분집합으로서 원소를 $k + 1$개 갖는다고 하자. [[finite-set]]의 정의의 전단사 $h : \{1, \dots, k+1\} \to \Delta$가 있으므로 $\Delta$의 원소 $a = h(k+1)$이 있다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $\Delta - \{a\}$는 원소를 $k$개 갖고, $\Delta$의 부분집합이므로 $\bigcup_{n=1}^{\infty} A_n$의 부분집합이다. 귀납 가정 $S_k$에 의해 자연수 $N'$이 있어 $N' \le m$인 모든 $m$에서 $\Delta - \{a\} \subseteq A_m$이다. 또 $a \in \bigcup_{n=1}^{\infty} A_n$이므로 [[sequence-of-sets|집합열]]의 (1)에 의해 $a \in A_K$인 자연수 $K$가 있다. $K \le N'$이면 $N = N'$, 그렇지 않으면 $N = K$로 둔다. (Z5)에 의해 $N' \le N$이고 $K \le N$이다. 이제 $N \le m$이면 (Z6)에 의해 $N' \le m$이므로 $\Delta - \{a\} \subseteq A_m$이고, $K \le m$이므로 [[sequence-of-sets|집합열]]의 (6)에 의해 $a \in A_K \subseteq A_m$이다. $\Delta = (\Delta - \{a\}) \cup \{a\}$([[set-operations|집합의 연산]]의 정의로 확인한다)이므로 $\Delta \subseteq A_m$이다. 곧 $S_{k+1}$이 성립한다.

**(2)** $\Gamma' = \bigcup_{n=1}^{\infty} \Gamma_n$이 모순인 집합이라 가정하자. 구조 (5)에 의해 $\Gamma'$의 유한 부분집합 $\Delta$로서 모순인 집합, 곧 $\Delta \vdash \bot$인 것이 있다. (1)에 의해 $\Delta \subseteq \Gamma_N$인 자연수 $N$이 있고, 구조 (2)에 의해 $\Gamma_N \vdash \bot$이다. 이것은 $\Gamma_N$이 무모순이라는 데 어긋나므로 $\Gamma'$은 무모순이다.

**(3)** 먼저 정의가 올바름을 본다. $\mathrm{Frm}$의 부분집합 $\Delta$와 자연수 $n$마다, $\Delta \cup \{e(n)\}$이 무모순이면 $g(n, \Delta) = \Delta \cup \{e(n)\}$, 그렇지 않으면 $g(n, \Delta) = \Delta \cup \{\neg e(n)\}$으로 둔다. 두 경우 가운데 정확히 하나가 성립하고 어느 경우에도 값은 식으로 주어진 $\mathrm{Frm}$의 부분집합이므로, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $g$는 $\mathbb{N} \times \mathscr{P}(\mathrm{Frm})$에서 $\mathscr{P}(\mathrm{Frm})$([[power-set]])으로의 함수이다. 재귀 정리를 $X = \mathscr{P}(\mathrm{Frm})$, $a = \Gamma$, 이 $g$에 쓰면 $\Gamma_1 = \Gamma$, $\Gamma_{n+1} = g(n, \Gamma_n)$인 함수 $\mathbb{N} \to \mathscr{P}(\mathrm{Frm})$, 곧 $\mathrm{Frm}$의 집합열이 하나로 정해진다. 이것이 진술의 $(\Gamma_n)$이다.

(i) 모든 $n$에서 $\Gamma_n \subseteq \Gamma_n \cup \{e(n)\}$이고 $\Gamma_n \subseteq \Gamma_n \cup \{\neg e(n)\}$이므로 $\Gamma_n \subseteq \Gamma_{n+1}$이다. 곧 $(\Gamma_n)$은 증가한다. [[sequence-of-sets|집합열]]의 (6)에 의해 $1 \le n$이면 $\Gamma = \Gamma_1 \subseteq \Gamma_n$이다. 모든 $\Gamma_n$이 무모순이라는 것은 수학적 귀납법으로 보인다. $\Gamma_1 = \Gamma$는 가정에 의해 무모순이다. $\Gamma_n$이 무모순이라 하자. $\Gamma_n \cup \{e(n)\}$이 무모순이면 $\Gamma_{n+1}$은 이 집합이므로 무모순이다. 그렇지 않으면 무모순 (6)의 둘째 문장에 의해 $\Gamma_n \cup \{e(n)\}$과 $\Gamma_n \cup \{\neg e(n)\}$ 가운데 하나는 무모순인데 앞의 것이 아니므로 $\Gamma_n \cup \{\neg e(n)\}$이 무모순이고, $\Gamma_{n+1}$은 이 집합이다.

(ii) $\Gamma_{n+1}$은 $\Gamma_n \cup \{e(n)\}$이거나 $\Gamma_n \cup \{\neg e(n)\}$이므로 $e(n)$이나 $\neg e(n)$을 원소로 갖는다.

(iii) $\Gamma^* \subseteq \mathrm{Frm}$이고 (i)과 (2)에 의해 $\Gamma^*$는 무모순이다. $\Gamma = \Gamma_1 \subseteq \Gamma^*$는 [[sequence-of-sets|집합열]]의 (2)이다. 완전함을 보이자. 논리식 $A$를 잡으면 $e$가 전사이므로 $e(n) = A$인 자연수 $n$이 있다. (ii)에 의해 $A \in \Gamma_{n+1}$이거나 $\neg A \in \Gamma_{n+1}$이고, $\Gamma_{n+1} \subseteq \Gamma^*$이므로 $A \in \Gamma^*$이거나 $\neg A \in \Gamma^*$이다.

**(4)** [[propositional-formula|명제 논리식]]의 (4)에 의해 $\mathrm{Frm}$은 가산 무한이므로, [[countably-infinite-set|가산 무한집합]]의 정의에 의해 전단사 $e : \mathbb{N} \to \mathrm{Frm}$이 있다. 이런 $e$ 하나를 잡아 (3)을 쓰면 (3)의 (iii)의 $\Gamma^*$가 구하는 집합이다.
:::

## 예시와 반례

:::example[부정이 이미 들어 있는 논리식은 더해지지 않는다]
$\Gamma = \{\neg p_1\}$로 두고 (3)의 구성을 아무 전단사 $e$로 하면, $e$가 전사이므로 $e(k) = p_1$인 자연수 $k$가 있습니다. (3)의 (i)에 의해 $\neg p_1 \in \Gamma \subseteq \Gamma_k$입니다. $\Delta = \Gamma_k \cup \{p_1\}$에서는 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (1)에 의해 $\Delta \vdash p_1$이고 $\neg p_1 \in \Delta$이므로, [[consistency-and-derivability|무모순과 도출 가능성의 관계]]의 (5)에 의해 $\Delta$는 모순인 집합입니다. 그래서 $\Gamma_{k+1} = \Gamma_k \cup \{\neg p_1\} = \Gamma_k$이고, 이 단계에서는 집합이 늘지 않습니다. $\Gamma^*$는 $\neg p_1$을 원소로 가지므로 [[complete-consistent-set-propositional|완전한 무모순 집합]]의 (2)에 의해 $p_1 \notin \Gamma^*$입니다.
:::

:::example[공집합을 포함하는 완전한 무모순 집합이 둘 이상인 경우]
(4)의 $\Gamma^*$는 하나로 정해지지 않습니다. $\Gamma = \emptyset$이라 하고, 모든 명제 변수에서 값이 $F$인 할당을 $v_0$, 모든 명제 변수에서 값이 $T$인 할당을 $v_1$이라 합시다([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)). [[complete-consistent-set-propositional|완전한 무모순 집합]]의 (8)에 의해 $\Gamma_{v_0}$과 $\Gamma_{v_1}$은 둘 다 $\emptyset$을 포함하는 완전한 무모순 집합입니다. [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (ii)에 의해 $p_1 \in \Gamma_{v_1}$이고 $p_1 \notin \Gamma_{v_0}$이므로 두 집합은 다릅니다. (4)는 그런 집합이 있다는 것만 말하고, (3)의 구성으로 얻는 $\Gamma^*$는 $e$를 정했을 때 [[recursion-theorem|재귀 정리]]에 의해 하나로 정해지는 것입니다.
:::

:::counterexample[증가하지 않는 집합열]
(1)에는 집합열이 증가한다는 가정이 필요합니다. $X = \mathbb{N}$이고 $A_n = \{n\}$이면 $\Delta = \{1, 2\}$는 $\bigcup_{n=1}^{\infty} A_n = \mathbb{N}$의 부분집합인 유한집합이지만, 원소가 하나인 $A_m$은 $\Delta$를 포함하지 않습니다. 마찬가지로 (2)에서도 증가한다는 가정을 뺄 수 없습니다. $\Gamma_1 = \{p_1\}$, $\Gamma_2 = \{\neg p_1\}$, $3$ 이상인 $n$에서 $\Gamma_n = \emptyset$이면 각 $\Gamma_n$은 무모순이지만 합집합 $\{p_1, \neg p_1\}$은 모순인 집합입니다.
:::

:::counterexample[무한집합은 한 항에 들지 않을 수 있다]
(1)에는 $\Delta$가 유한집합이라는 가정이 필요합니다. $X = \mathbb{N}$이고 $A_n = \{1, \dots, n\}$이면 $(A_n)$은 증가하고 합집합은 $\mathbb{N}$입니다. $\Delta = \mathbb{N}$으로 두면 어느 $A_m$도 $\Delta$를 포함하지 않습니다. $m + 1 \in \mathbb{N}$이지만 $m + 1 \notin A_m$이기 때문입니다.
:::

## 확인 질문

:::check[$\Gamma$가 이미 완전한 무모순 집합이면 (3)의 구성이 주는 $\Gamma^*$는 무엇인가?]
$\Gamma$ 자신입니다. $\Gamma^*$는 $\Gamma$를 포함하는 무모순인 집합이므로 [[complete-consistent-set-propositional|완전한 무모순 집합]]의 (7)에 의해 $\Gamma^* = \Gamma$입니다. 곧 $e$를 어떻게 잡아도 모든 $n$에서 $\Gamma_n = \Gamma$입니다.
:::

:::check[(3)의 구성에서 $\Gamma_n \cup \{e(n)\}$과 $\Gamma_n \cup \{\neg e(n)\}$이 둘 다 모순인 집합이 되는 단계가 있을 수 있는가?]
없습니다. 그런 단계가 있으면 [[consistency-and-derivability|무모순과 도출 가능성의 관계]]의 (6)에 의해 $\Gamma_n$이 모순인 집합이 되는데, (3)의 (i)에 의해 $\Gamma_n$은 무모순입니다. 그래서 "그렇지 않을 때" 더하는 $\neg e(n)$은 무모순을 깨지 않습니다.
:::
