---
title: 명제 논리식의 형성열
title_en: Formation Sequences for Propositional Formulas
aliases: [형성열, 논리식의 형성열, formation sequence]
kind: proposition
field: logic-foundations
msc: ["03B05"]
level: intro
summary: 앞에 나온 논리식에 연결사를 붙여 가며 논리식을 하나씩 적어 나간 목록을 형성열이라 한다. 기호열이 명제 논리식인 것은 정확히 그것으로 끝나는 형성열이 있을 때이고, 형성열의 항은 모두 논리식이며, 형성열의 앞부분과 두 형성열을 이어 붙인 것도 형성열이다.
requires: [propositional-formula, closure-under-operations, string-of-symbols]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Formation Sequences 절, Definition Formation sequences for formulas, 그 뒤의 Example, Proposition, Lemma, Theorem, content/propositional-logic/syntax-and-semantics/formation-sequences.tex:19–151; Formation Sequences 절(1차 논리), Definition Formation sequences for formulas 와 그 뒤의 명제들, content/first-order-logic/syntax-and-semantics/formation-sequences.tex:63–174"
    checked: original
    note: "출처는 기호열의 유한 열 ⟨A₀, …, A_n⟩ 이 A 의 형성열이라는 것을 A = A_n 이고 각 i ≤ n 에서 A_i 가 원자이거나 j, k < i 가 있어 A_i 가 ¬A_j, (A_j ∧ A_k), (A_j ∨ A_k), (A_j → A_k), (A_j ↔ A_k) 가운데 하나인 것으로 정의한다(formation-sequences.tex:19–34). 이 항목의 (1)이 같은 조건이고, 번호를 1 부터 매기며 ↔ 와 괄호가 없는 폴란드 표기로 적는다. 출처는 논리식마다 형성열이 있다는 것(Proposition formed, 63–95행)을 논리식에 대한 귀납으로, 형성열이 있으면 논리식이라는 것(Theorem fseq-frm-equiv, 114–151행)을 형성열의 길이에 대한 강한 귀납으로 증명한다. 이 항목은 두 방향을 closure-under-operations 의 (9)(v)에서 얻는다. 그 증명이 같은 두 귀납을 일반 규칙에 대해 한 것이다. 출처의 Lemma fseq-init(103–112행)은 형성열의 앞부분이 그 마지막 항의 형성열이라는 것이고 증명은 Exercise 로 남긴다. 이 항목의 (3)이 그것이다. 출처 Proposition formed 의 증명은 B 와 C 의 형성열을 이어 놓고 끝에 (B ∧ C) 를 붙인다. 이 항목의 (4)가 그 구성이다. 예시 '군더더기가 든 형성열'은 출처 Example(36–61행)의 두 형성열을 폴란드 표기와 1 부터 매기는 변수 번호로 옮긴 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 부분논리식 상한의 경계값, 변수 집합 기호를 PV 로)"
updated: 2026-12-16
---

:::statement
명제 논리의 알파벳 $\Sigma$, 원자 논리식의 집합 $\mathrm{At}$, 논리식의 집합 $\mathrm{Frm} = \operatorname{Clo}_{R_o}(\mathrm{At})$, 두 자리 연결사 $\ast$와 보통 표기는 [[propositional-formula|명제 논리식]]의 것이다. $(R, B)$-형성열은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이고, 기호열과 이어 붙이기, 앞부분은 [[string-of-symbols|기호열]]의 것이다. 형성열은 $\Sigma^*$ 위의 기호열, 곧 $(\Sigma^*)^*$의 원소이고, 그 항은 $\Sigma$ 위의 기호열이다.

**형성열.** $(R_o, \mathrm{At})$-형성열을 **명제 논리식의 형성열**(formation sequence)이라 하고, 길이가 $1$ 이상이며 마지막 항이 $A$인 것을 **$A$의 형성열**이라 한다.

다음이 성립한다. 아래에서 형성열은 명제 논리식의 형성열이다.

1. (조건) $\sigma \in (\Sigma^*)^*$가 형성열인 것은 정확히 $1 \le i \le \operatorname{len}(\sigma)$인 모든 $i$에서 다음 셋 가운데 하나가 성립할 때이다.
   - (i) $\sigma(i)$는 원자 논리식이다.
   - (ii) $\sigma(i) = \neg \sigma(j)$인 $j < i$가 있다.
   - (iii) $\sigma(i) = \ast\, \sigma(j)\, \sigma(k)$인 $j, k < i$와 두 자리 연결사 $\ast$가 있다. 곧 $\sigma(i) = (\sigma(j) \ast \sigma(k))$이다.
2. (논리식과 형성열) $\Sigma$ 위의 기호열 $A$가 논리식인 것은 정확히 $A$의 형성열이 있을 때이다.
3. (항과 앞부분) 형성열의 항은 모두 논리식이다. 형성열 $\sigma$와 $1 \le k \le \operatorname{len}(\sigma)$인 $k$에 대하여 $\sigma|_k$는 $\sigma(k)$의 형성열이다.
4. (이어 붙이기) $\sigma$가 $A$의 형성열이고 $\tau$가 $B$의 형성열이면 $\sigma \frown \langle \neg A \rangle$는 $\neg A$의 형성열이고, 두 자리 연결사 $\ast$마다 $\sigma \frown \tau \frown \langle \ast A B \rangle$는 $(A \ast B)$의 형성열이다.
:::

:::english
The alphabet $\Sigma$, the set $\mathrm{At}$ of atomic formulas, the set of formulas $\mathrm{Frm} = \operatorname{Clo}_{R_o}(\mathrm{At})$, the two-place connectives $\ast$ and the usual notation are as in "propositional formula". $(R, B)$-formation sequences are as in "the smallest subset closed under rules", and strings, concatenation and prefixes are as in "string of symbols". A formation sequence is a string over $\Sigma^*$, that is, an element of $(\Sigma^*)^*$, whose terms are strings over $\Sigma$.

**Formation sequences.** An $(R_o, \mathrm{At})$-formation sequence is called a **formation sequence of propositional formulas**, and one of length at least $1$ whose last term is $A$ is called a **formation sequence for $A$**.

The following hold. Below, "formation sequence" means a formation sequence of propositional formulas.

1. (Condition) $\sigma \in (\Sigma^*)^*$ is a formation sequence exactly when, for every $1 \le i \le \operatorname{len}(\sigma)$, one of the following holds: (i) $\sigma(i)$ is an atomic formula; (ii) there is $j < i$ with $\sigma(i) = \neg \sigma(j)$; (iii) there are $j, k < i$ and a two-place connective $\ast$ with $\sigma(i) = \ast\, \sigma(j)\, \sigma(k)$, that is, $\sigma(i) = (\sigma(j) \ast \sigma(k))$.
2. (Formulas and formation sequences) A string $A$ over $\Sigma$ is a formula exactly when there is a formation sequence for $A$.
3. (Terms and prefixes) Every term of a formation sequence is a formula. For a formation sequence $\sigma$ and $1 \le k \le \operatorname{len}(\sigma)$, $\sigma|_k$ is a formation sequence for $\sigma(k)$.
4. (Concatenation) If $\sigma$ is a formation sequence for $A$ and $\tau$ is a formation sequence for $B$, then $\sigma \frown \langle \neg A \rangle$ is a formation sequence for $\neg A$, and for each two-place connective $\ast$, $\sigma \frown \tau \frown \langle \ast A B \rangle$ is a formation sequence for $(A \ast B)$.
:::

## 직관

논리식 $\neg (p_1 \land p_2)$를 만드는 과정을 적어 보면 "$p_1$, $p_2$, 그 둘을 $\land$로 묶은 것, 그것의 부정" 순서가 됩니다. 이렇게 앞에서 이미 적은 논리식에 연결사를 붙여 새 논리식을 하나씩 적어 나간 목록이 형성열입니다.

명제 논리식은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]으로, 곧 위에서 내려다보는 교집합으로 정의했습니다. 형성열은 같은 집합을 아래에서 쌓아 올리는 그림입니다. (2)는 두 그림이 같은 집합을 준다는 것이고, 그래서 "이렇게 만들어지는 것만이 논리식"이라는 말을 형성열이 있다는 말로 바꿀 수 있습니다.

형성열은 논리식마다 하나로 정해지지 않습니다. 쓸데없는 논리식이 끼어 있거나 같은 논리식이 두 번 나와도 형성열입니다. 형성열에서 중요한 것은 있느냐 없느냐입니다.

## 증명

:::idea
일반 규칙의 형성열에 관한 사실을 이 연산의 족에 옮긴다. 규칙의 전제가 앞에 나온다는 조건이 "$j < i$"가 된다.
:::

:::proof
**(1)** [[propositional-formula|명제 논리식]]에서 $R_o$의 규칙은 $(\langle A \rangle, \neg A)$와 $(\langle A, B \rangle, \ast A B)$ 꼴이다($A, B \in \Sigma^*$). [[string-of-symbols|기호열]]의 (6)에 의해 $\langle A \rangle$에 나오는 원소는 $A$뿐이고 $\langle A, B \rangle$에 나오는 원소는 $A$와 $B$뿐이다. $A$가 $\sigma|_{i-1}$에 나오는 것은 정확히 $A = \sigma(j)$인 $j < i$가 있을 때이다. 따라서 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 형성열의 조건 "$\sigma(i) \in \mathrm{At}$이거나, $(s, \sigma(i)) \in R_o$이고 $s$에 나오는 원소가 모두 $\sigma|_{i-1}$에 나오는 $s$가 있다"는 (i), (ii), (iii) 가운데 하나와 같다.

**(2)** 닫힘의 (9)(v)를 $\mathrm{Frm} = \operatorname{Clo}_{R_o}(\mathrm{At})$에 쓴다.

**(3)** 첫 문장은 닫힘의 (9)(iv)이다. $\sigma|_k$는 기호열의 (5)(i)에 의해 $\sigma$의 앞부분이므로 닫힘의 (9)(ii)에 의해 형성열이고, 길이가 $k \ge 1$이며 마지막 항이 $\sigma(k)$이다.

**(4)** $A$는 $\sigma$에 나오므로 닫힘의 (9)(iii)의 둘째 문장을 규칙 $(\langle A \rangle, \neg A)$에 쓰면 $\sigma \frown \langle \neg A \rangle$는 형성열이다. 닫힘의 (9)(iii)의 첫 문장에 의해 $\sigma \frown \tau$는 형성열이고, $A$와 $B$가 그것에 나오므로(기호열의 (6)) 같은 둘째 문장을 규칙 $(\langle A, B \rangle, \ast A B)$에 쓰면 $\sigma \frown \tau \frown \langle \ast A B \rangle$는 형성열이다. 두 경우 모두 마지막 항이 각각 $\neg A$, $\ast A B$이다.
:::

## 예시와 반례

:::example[군더더기가 든 형성열]
논리식 $\neg (p_2 \land p_1)$, 곧 기호열 $\neg \land p_2 p_1$의 형성열로
$$
\begin{gathered}
\langle p_1,\ p_2,\ (p_2 \land p_1),\ \neg (p_2 \land p_1) \rangle, \\
\langle p_1,\ p_2,\ p_1,\ (p_2 \land p_1), \\
(p_1 \to p_2),\ \neg (p_2 \land p_1) \rangle
\end{gathered}
$$
가 있습니다. 첫째 것은 (1)에 의해 차례로 원자, 원자, (iii)의 $j = 2$, $k = 1$, (ii)의 $j = 3$입니다. 둘째 것에는 두 번 나오는 $p_1$과 마지막 논리식을 만드는 데 쓰이지 않는 $(p_1 \to p_2)$가 끼어 있지만, 각 항이 (1)의 조건을 만족하므로 형성열입니다. 둘째 것을 (3)에 따라 넷째 항까지 자른 $\langle p_1, p_2, p_1, (p_2 \land p_1) \rangle$은 $(p_2 \land p_1)$의 형성열입니다.
:::

:::counterexample[앞에 아무것도 없는 부정]
길이 $1$인 열 $\langle \neg p_1 \rangle$은 형성열이 아닙니다. 첫째 항 $\neg p_1$은 원자 논리식이 아니고, (ii)나 (iii)에 쓸 $j < 1$이 없기 때문입니다. $\neg p_1$은 논리식이지만, 형성열은 그것을 만드는 데 쓴 $p_1$을 앞에 적어야 합니다. $\langle p_1, \neg p_1 \rangle$은 형성열입니다.
:::

:::counterexample[재료보다 먼저 놓인 논리곱]
$\langle (p_1 \land p_2),\ p_1,\ p_2 \rangle$은 형성열이 아닙니다. 항은 모두 논리식이지만, 첫째 항 $\land p_1 p_2$는 원자가 아니고 그 앞에 아무 항도 없어 (1)의 조건을 만족하지 않습니다. 형성열에서는 항의 순서가 중요합니다.
:::

## 확인 질문

:::check[$\langle p_1, \neg p_1 \rangle \frown \langle p_2 \rangle$은 형성열인가?]
그렇습니다. 셋째 항 $p_2$가 원자이므로 (1)의 (i)을 만족하고, 앞의 두 항도 조건을 만족합니다. 마지막 항이 $p_2$이므로 정의에 의해 $p_2$의 형성열입니다. (3)에 의해 앞부분 $\langle p_1, \neg p_1 \rangle$은 $\neg p_1$의 형성열입니다.
:::

:::check[논리식 $A$의 형성열의 길이는 $A$의 길이보다 길 수 있는가?]
그렇습니다. 형성열에는 군더더기 항을 얼마든지 넣을 수 있으므로, 예를 들어 $\langle p_1, p_1, p_1 \rangle$은 길이가 $3$이고 길이가 $1$인 $p_1$의 형성열입니다.
:::
