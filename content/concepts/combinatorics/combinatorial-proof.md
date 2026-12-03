---
title: 조합적 증명
title_en: Combinatorial Proof
aliases: [두 번 세기 증명, 전단사 증명, 셈에 의한 증명, combinatorial proof, bijective proof, proof by double counting]
kind: method
field: combinatorics
msc: ["05A19"]
level: undergrad
summary: 정수에 관한 등식을, 같은 유한집합을 두 방법으로 세어 두 답이 나오게 하거나 두 유한집합 사이의 전단사를 만들어 보이는 증명 방법이다. 원소의 개수가 하나로 정해진다는 것이 그 근거이다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, disjoint-union-count, prime-number, well-ordering-principle, binomial-coefficient, counting-by-fibres, double-counting, number-of-subsets-of-given-size]
sources:
  - ref: levin-discrete-mathematics
    loc: "3.6 Combinatorial Proofs, 문단 source/sec_counting-proofs.ptx:76–81, Example 3.6.4, 292–329(문단 321), Example 3.6.5, 331–366, 소절 'More Proofs', 문단 470–497; 3.1 Pascal's Arithmetical Triangle, Remark 3.1.7, source/sec_counting-pascal.ptx:734–740; 3.6 Additional Exercises 5번, source/exercises/counting-proofs.ptx:204–267, 6번, 269–303, 9번, 381–393"
    checked: original
    note: "출처는 같은 셈의 물음을 두 방법으로 답해 두 식이 같음을 보이는 증명을 조합적 증명이라 부르고(76–81), 소절 'More Proofs' 에서 그 절차를 '두 방법으로 답할 수 있는 셈의 물음을 찾는다, 한 답이 A 인 까닭을 설명한다, 다른 답이 B 인 까닭을 설명한다'의 세 단계와 '둘 다 같은 물음의 답이므로 A = B 이다'로 적는다(470–497). 이 항목의 틀 '두 번 세는 꼴'은 이 절차를 유한집합의 말로 쓴 것이다. 출처는 두 답이 같아야 하는 까닭을 Example 3.6.4 의 풀이에서 'We answered the same question in two different ways, so the two answers must be the same'(321)이라고 적고, Remark 3.1.7 은 두 집합 사이에 전단사가 있으면 원소의 개수가 같다는 것을 '증명할 수 있다(You can prove that ...)'고 적는다. 이 항목의 '왜 올바른가'는 그 둘을 number-of-elements-is-unique 의 1, 2 로 정당화한다. 예시 '대칭 C(n, k) = C(n, n − k)의 조합적 증명'은 Example 3.6.5(뺄 것을 고르는 셈과 비트열의 0 과 1 을 바꾸는 셈)와 같은 등식을 같은 발상(여집합)으로 보인 것이고, 예시 '흡수 등식의 조합적 증명'은 Additional Exercises 6번이 조합적 증명을 묻는 등식이며 그 힌트가 가리키는 5번(들러리 여섯과 그 가운데 대표 하나를 고르는 두 순서)과 같은 발상이다. 확인 질문 '$1 + 2 + 3 = C(4, 2)$를 조합적 증명으로 보이려면 무엇을 세면 되는가?'는 Additional Exercises 9번(1 + 2 + ⋯ + n = C(n + 1, 2)의 조합적 증명)의 n = 3 인 경우이다. 확인 질문 '원소가 $4$개인 집합 $A$에서, 원소가 $2$개인 부분집합 $S$와 $S$에 속하지 않는 $A$의 원소 $x$의 쌍 $(S, x)$는 몇 개인가? 두 가지로 세어라.'는 Additional Exercises 5번(들러리 무리를 먼저 고르는 셈과 대표를 먼저 고르는 셈)과 같은 발상이고, x 가 S 밖의 원소라는 점이 다르다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.3 Binomial coefficients, Theorem 1.3.3 과 그 증명, p.19; Exercises 1.3 의 3, 4, 5, 14번, p.20–21"
    checked: original
    note: "출처는 Theorem 1.3.3(대칭)을 '조합적으로 쉽게 보인다'며 원소 i 개인 부분집합과 그 여집합의 일대일 대응으로 증명하며, Exercises 1.3 의 3, 4, 5, 14번에서 'Use a combinatorial argument', 'Give a combinatorial proof' 로 이 방법을 묻는다. 예시 '대칭 C(n, k) = C(n, n − k)의 조합적 증명'은 Theorem 1.3.3 의 증명과 같은 발상이다. 확인 질문 '$1 + 2 + 3 = C(4, 2)$를 조합적 증명으로 보이려면 무엇을 세면 되는가?'는 Exercises 1.3 의 3번(Σ_{k=0}^{n} C(k, i) = C(n + 1, i + 1) 의 조합적 논증)의 i = 1, n = 3 인 경우이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(n = 0, T = ∅ 경계 진술, 고정 번호). 자기 검토에서 메모의 부정·최초 주장 6곳, 근거 없는 작은 사실 4개, 다른 항목의 증명을 인용하던 문장 1개를 고쳤다."
added: 2026-12-02
---

:::statement
유한집합, "원소를 $n$개 갖는다"는 [[finite-set]]의 것이고 원소의 개수 $|X|$는 [[number-of-elements-is-unique]]의 것이며, 전단사는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. $a$, $b$가 $0$ 이상인 정수일 때 등식 $a = b$를 **조합적 증명**(combinatorial proof)으로 보이는 틀은 다음 둘 가운데 하나이다.

**두 번 세는 꼴.**
1. 유한집합 $X$를 하나 정한다.
2. $X$가 원소를 $a$개 갖는다는 것을 보인다.
3. $X$가 원소를 $b$개 갖는다는 것을 다른 방법으로 보인다.
4. $a = b$라고 결론짓는다.

**전단사로 잇는 꼴.**
1. 원소를 $a$개 갖는 집합 $X$와 원소를 $b$개 갖는 집합 $Y$를 정한다.
2. $X$에서 $Y$로의 전단사를 만든다. 곧 함수 $\varphi : X \to Y$를 정하고 단사이고 전사임을 보인다.
3. $a = b$라고 결론짓는다.

두 꼴의 둘째, 셋째 단계에서 개수를 보이는 데에는 [[counting-by-fibres|섬유로 나누어 세기]], [[double-counting|두 가지로 세기]], [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]처럼 이미 증명된 셈의 정리를 쓴다.
:::

:::english
Finite sets and "has $n$ elements" are as in the item on finite sets, the number of elements $|X|$ is as in the item on the uniqueness of the number of elements, and bijections are as in the item on injections, surjections and bijections. For integers $a, b \ge 0$, a **combinatorial proof** of the equality $a = b$ follows one of the following two forms.

**Counting twice.**
1. Fix a finite set $X$.
2. Show that $X$ has $a$ elements.
3. Show by another method that $X$ has $b$ elements.
4. Conclude that $a = b$.

**Connecting by a bijection.**
1. Fix a set $X$ with $a$ elements and a set $Y$ with $b$ elements.
2. Construct a bijection from $X$ to $Y$; that is, define a function $\varphi : X \to Y$ and show that it is injective and surjective.
3. Conclude that $a = b$.

In the second and third steps of either form, the numbers of elements are established using counting theorems already proved, such as counting by fibres, double counting, and the number of subsets of a given size.
:::

## 직관

교실에 앉은 학생 수를 줄마다 세어 더해도, 분단마다 세어 더해도 같은 수가 나와야 합니다. 두 셈이 다른 식을 주면 그 두 식이 같다는 등식을 얻습니다. 교실이 집합 $X$, 줄마다 세기와 분단마다 세기가 둘째와 셋째 단계입니다. 학생과 의자를 하나씩 짝지을 수 있으면 학생 수와 의자 수가 같다는 것이 전단사로 잇는 꼴에 해당합니다.

이 방법은 등식의 양변이 무언가의 개수로 읽힐 때 씁니다. 그래서 양변이 $0$ 이상인 정수여야 하고, 빼기가 들어 있는 등식(예: 교대합)은 음의 항을 반대편으로 옮겨 양변을 모두 개수로 읽을 수 있게 한 뒤에 씁니다.

## 왜 올바른가

두 번 세는 꼴에서는 같은 집합 $X$가 원소를 $a$개 갖고 원소를 $b$개도 가지므로, [[number-of-elements-is-unique]]의 1(유일성)에 의해 $a = b$이다. 전단사로 잇는 꼴에서는 $X$가 원소를 $a$개, $Y$가 원소를 $b$개 갖고 $X$에서 $Y$로의 전단사가 있으므로, [[number-of-elements-is-unique]]의 2에 의해 $a = b$이다.

곧 이 방법은 새 원리를 받아들이는 것이 아니라, 원소의 개수가 하나로 정해진다는 정리를 쓰는 것입니다. 출처는 이 부분을 "같은 물음에 두 방법으로 답했으므로 두 답은 같아야 한다"고 적습니다. 증명에서 공들여야 하는 곳은 둘째와 셋째 단계, 곧 두 셈이 **같은 집합**의 원소를 빠짐없이 한 번씩 센다는 것과 만든 함수가 정말 전단사라는 것입니다.

## 예시와 반례

:::example[대칭 C(n, k) = C(n, n − k)의 조합적 증명]
$n$이 $0$ 이상인 정수이고 $k$가 정수일 때 $C(n, k) = C(n, n - k)$를 전단사로 잇는 꼴로 보인다. 원소를 $n$개 갖는 집합 $A$를 하나 잡는다(예컨대 [[finite-set]]의 (F2)에 의해 $\{1, \dots, n\}$). [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $X = \mathscr{P}_k(A)$는 원소를 $C(n, k)$개, $Y = \mathscr{P}_{n-k}(A)$는 원소를 $C(n, n - k)$개 갖는다.

$S \in X$이면 $S \subseteq A$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $A - S$는 원소를 $n - k$개 갖고, $A - S \subseteq A$이므로 $A - S \in Y$이다. 같은 이유로 $T \in Y$이면 $A - T$는 원소를 $n - (n - k) = k$개 가지므로 $A - T \in X$이다. 따라서 $\varphi(S) = A - S$, $\psi(T) = A - T$로 정한 함수 $\varphi : X \to Y$, $\psi : Y \to X$가 있다.

$S \subseteq A$이면 $A - (A - S) = S$이다. $x \in A - (A - S)$인 것은 $x \in A$이고 "$x \in A$이고 $x \notin S$"가 거짓인 것, 곧 $x \in A$이고 $x \in S$인 것이고, $S \subseteq A$이므로 이것은 $x \in S$와 같다. 따라서 $\psi(\varphi(S)) = S$, $\varphi(\psi(T)) = T$이다. $\varphi(S) = \varphi(S')$이면 $S = \psi(\varphi(S)) = \psi(\varphi(S')) = S'$이므로 $\varphi$는 단사이고, $T = \varphi(\psi(T))$이므로 전사이다. 틀에 의해 $C(n, k) = C(n, n - k)$이다. 이것은 [[binomial-coefficient|이항계수]]의 (3)과 같은 등식이다. $\blacksquare$
:::

:::example[흡수 등식의 조합적 증명]
$n \ge 1$이고 $k \ge 0$인 정수에 대하여 $C(n, k) \cdot k = n \cdot C(n - 1, k - 1)$을 두 번 세는 꼴로 보인다. 원소를 $n$개 갖는 집합 $A$를 잡고, 원소 $k$개인 부분집합과 그 안의 원소 하나의 쌍 전체
$$
\begin{aligned}
R = \{(S, x) \in {}&\mathscr{P}_k(A) \times A : \\
&x \in S\}
\end{aligned}
$$
를 센다. [[double-counting|두 가지로 세기]]의 기호로 $S \in \mathscr{P}_k(A)$이면 $R_S = \{x \in A : x \in S\} = S$이므로 원소가 $k$개이다.

$x \in A$이면 $R^x = \{S \in \mathscr{P}_k(A) : x \in S\}$이다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $A' = A - \{x\}$는 원소를 $n - 1$개 갖는다. $S \in R^x$이면 $S \ne \emptyset$이므로 [[finite-set]]의 (F2)에 의해 $k \ne 0$이고, $k \ge 0$이므로 [[well-ordering-principle]]의 (Z5)와 [[prime-number]]의 (Z1)에 의해 $k - 1 \ge 0$이다. 그러면 (b)에 의해 $S - \{x\}$는 원소를 $k - 1$개 갖는 $A'$의 부분집합이다. 거꾸로 $U \in \mathscr{P}_{k-1}(A')$이면 $x \notin U$이므로 (a)에 의해 $U \cup \{x\}$는 원소를 $k$개 갖고 $x$를 포함하는 $A$의 부분집합이다. $x \in S$이면 $(S - \{x\}) \cup \{x\} = S$이고 $x \notin U$이면 $(U \cup \{x\}) - \{x\} = U$이므로, $S$를 $S - \{x\}$로 보내는 함수는 $R^x$에서 $\mathscr{P}_{k-1}(A')$으로의 전단사이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)과 (F4)에 의해 $R^x$는 원소를 $C(n - 1, k - 1)$개 갖는다.

$\mathscr{P}_k(A)$와 $A$는 유한집합이므로 [[double-counting|두 가지로 세기]]의 (5)에 의해 $|\mathscr{P}_k(A)| \cdot k = |A| \cdot C(n - 1, k - 1)$, 곧 $C(n, k) \cdot k = n \cdot C(n - 1, k - 1)$이다. 이것은 [[binomial-coefficient|이항계수]]의 (4)의 등식이다. $\blacksquare$
:::

:::counterexample[전단사가 아닌 대응으로 센 것]
"원소 둘인 부분집합 $S$에 가장 작은 원소만 남긴 $\{\min S\}$를 대응시키면 $\mathscr{P}_2(\{1, 2, 3, 4\})$와 $\mathscr{P}_1(\{1, 2, 3, 4\})$가 짝지어지므로 $C(4, 2) = C(4, 1)$"이라고 하면 틀립니다. 실제로 $C(4, 2) = 6$이고 $C(4, 1) = 4$입니다. 이 대응은 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$를 모두 $\{1\}$로 보내므로 단사가 아니고, $\{4\}$로 가는 원소가 없으므로 전사도 아닙니다. 전단사로 잇는 꼴의 둘째 단계를 건너뛰면 이런 거짓 등식이 나옵니다.
:::

## 확인 질문

:::check[원소가 $4$개인 집합 $A$에서, 원소가 $2$개인 부분집합 $S$와 $S$에 속하지 않는 $A$의 원소 $x$의 쌍 $(S, x)$는 몇 개인가? 두 가지로 세어라.]
$12$개입니다. $S$로 묶으면 $\mathscr{P}_2(A)$의 원소 $C(4, 2) = 6$개마다 $x$는 $A - S$의 원소 $2$개이므로 $6 \cdot 2 = 12$입니다. $x$로 묶으면 $A$의 원소 $4$개마다 $S$는 $x$를 포함하지 않는 원소 둘인 부분집합, 곧 $\mathscr{P}_2(A - \{x\})$의 원소이므로 $C(3, 2) = 3$개이고 $4 \cdot 3 = 12$입니다. [[double-counting|두 가지로 세기]]의 (5)에 의해 두 답이 같아야 하고, 실제로 같습니다.
:::

:::check[$1 + 2 + 3 = C(4, 2)$를 조합적 증명으로 보이려면 무엇을 세면 되는가?]
$\mathscr{P}_2(\{1, 2, 3, 4\})$를 셉니다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 원소는 $C(4, 2)$개입니다. 다른 방법으로, 부분집합을 큰 쪽 원소 $j$로 묶으면 $j = 2, 3, 4$이고 큰 쪽이 $j$인 것은 작은 쪽을 $\{1, \dots, j - 1\}$에서 고른 $j - 1$개입니다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 전체는 $1 + 2 + 3$개이므로 두 수가 같습니다.
:::
