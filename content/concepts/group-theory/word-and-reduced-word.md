---
title: 낱말과 줄인 낱말
title_en: Words and Reduced Words
aliases: [낱말, 줄인 낱말, 기약 낱말, 역낱말, 낱말의 줄이기, 뒷부분, word, reduced word, freely reduced word, free reduction, suffix]
kind: definition
field: group-theory
msc: ["20E05", "20F10"]
level: undergrad
summary: 집합 S 의 원소마다 그것과 그것의 형식적인 역, 두 글자를 만들고 그 글자를 유한 개 늘어놓은 것을 낱말이라 한다. 서로 역인 두 글자가 이웃하지 않는 낱말이 줄인 낱말이다. 이웃한 역글자 쌍을 어떤 차례로 지워 나가도 끝에 남는 줄인 낱말은 하나뿐이다.
requires: [set, subset, function, cartesian-product, finite-set, image-and-preimage, image-of-finite-set, well-ordering-principle, even-and-odd, string-of-symbols]
sources:
  - ref: mathlib4-free-groups
    loc: "FreeGroup/Basic.lean:72–87 (Red.Step, Red), 103 (Step.length), 160–199 (diamond_aux, diamond, church_rosser), 325–336 (length_le, length), 366–421 (IsReduced 와 그 성질), 517–535 (invRev), 575–576 (Red.invRev); FreeGroup/Reduce.lean:35–42 (reduce), 65–147 (reduce.red, reduce.min, reduce.idem, reduce.eq_of_red), 238 (reduce_invRev), 265 (reduce_append_reduce_reduce), 273 (reduce_invRev_left_cancel), 332–347 (isReduced_iff_reduce_eq)"
    checked: original
    note: "출처는 글자를 α × Bool 의 원소로, 낱말을 그 유한 목록으로 두고, 이웃한 역글자 쌍 하나를 지우는 관계 Red.Step 을 정한 뒤 처치–로서 정리(church_rosser)로 지우는 차례가 결과를 바꾸지 않음을 증명한다. 그 증명은 한 낱말에서 두 곳을 지운 결과를 비교하는 diamond_aux 에 기댄다. 이 항목은 글자를 S × {1, −1} 의 원소로 쓰고, 줄이기 ρ 를 맨 끝에 글자를 하나씩 붙이는 재귀로 먼저 정한 뒤 (2)의 상쇄로 (4)–(6)을 얻는다. 출처의 reduce 도 재귀로 정한 함수이고 글자를 맨 앞에 붙인다. (3)은 출처의 reduce.idem 과 isReduced_iff_reduce_eq, (6)은 reduce.red, reduce.eq_of_red, length, (7)은 reduce_invRev 와 reduce_invRev_left_cancel 에 해당한다."
  - ref: kapovich-myasnikov-stallings-foldings
    loc: "Convention 2.6, p. 4; 3절 첫머리, p. 5"
    checked: original
    note: "출처는 알파벳 X ∪ X⁻¹ 의 낱말이 aa⁻¹ 이나 a⁻¹a 꼴의 부분 낱말을 품지 않을 때 freely reduced 라 하고, 할 수 있는 상쇄를 모두 해서 얻는 줄인 낱말에 기호를 준다."
  - ref: macdonald-modern-algebra
    loc: "Free Groups 절, Definition 'Free Group' (def-free-group), source/main.ptx:6445–6458"
    checked: original
    note: "출처는 새 기호의 집합 A⁻¹ 을 만들어 A ∪ A⁻¹ 의 기호로 쓴 유한 낱말을 다루고, 이웃한 aa⁻¹ 이나 a⁻¹a 를 지워 얻는 낱말을 같은 것으로 본다. 이 항목은 낱말을 같은 것으로 보는 대신 줄인 낱말 하나를 대표로 쓴다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
기호열, $X^*$, 길이 $\operatorname{len}$, 빈 기호열 $\varepsilon$, $\langle a_1, \dots, a_n \rangle$, 이어 붙이기 $\frown$, 앞부분, "나온다"는 [[string-of-symbols|기호열]]의 것이다. 정수의 순서는 [[well-ordering-principle|정렬 원리]]의 것이다. 아래에서 $S$는 집합이고 공집합이어도 된다.

**글자와 낱말.** $S^{\pm} = S \times \{1, -1\}$로 쓰고 그 원소를 $S$ 위의 **글자**(letter)라 한다. $S^{\pm}$ 위의 기호열, 곧 $(S^{\pm})^*$의 원소를 $S$ 위의 **낱말**(word)이라 한다. 글자 $a = (s, \delta)$의 **역글자**를 $\operatorname{inv}(a) = (s, -\delta)$로 정한다. $\operatorname{inv}(\operatorname{inv}(a)) = a$이고 $\operatorname{inv}(a) \ne a$이다. 길이가 $n$인 낱말 $w$에 대하여, $1 \le i \le n$에서의 값이 $\operatorname{inv}(w(n + 1 - i))$인 길이 $n$인 낱말을 $w$의 **역낱말**이라 하고 $\operatorname{inv}(w)$로 쓴다. $s \in S$가 낱말 $w$에 **나온다**는 것은 $(s, 1)$이나 $(s, -1)$이 $w$에 나온다는 것이다.

**뒷부분.** 낱말 $w$, $v$에 대하여 $w = u \frown v$인 낱말 $u$가 있으면 $v$를 $w$의 **뒷부분**(suffix)이라 한다.

**줄인 낱말.** 길이가 $n$인 낱말 $w$가 **줄인 낱말**(reduced word)인 것은 정확히 $1 \le i \le n - 1$인 모든 정수 $i$에서 $w(i + 1) \ne \operatorname{inv}(w(i))$일 때이다.

**글자 붙이기와 줄이기.** 낱말 $u$와 글자 $a$에 대하여, $u = u' \frown \langle \operatorname{inv}(a) \rangle$인 낱말 $u'$이 있으면 $u \odot a = u'$으로, 없으면 $u \odot a = u \frown \langle a \rangle$로 정한다. [[string-of-symbols|기호열]]의 (4)의 (i)에 의해 $u'$은 있으면 하나뿐이다. 기호열의 (7)에 의해
$$
\begin{gathered}
\rho(\varepsilon) = \varepsilon, \\
\rho(w \frown \langle a \rangle) = \rho(w) \odot a \\
(w \in (S^{\pm})^*,\ a \in S^{\pm})
\end{gathered}
$$
인 함수 $\rho : (S^{\pm})^* \to (S^{\pm})^*$가 정확히 하나 있다. $\rho(w)$를 $w$를 **줄인 것**이라 한다.

**지우기.** 낱말 $u$, $v$와 글자 $a$가 있어 $w = u \frown \langle a, \operatorname{inv}(a) \rangle \frown v$이고 $w' = u \frown v$이면, $w$에서 이웃한 역글자 쌍을 **한 번 지워** $w'$을 얻는다고 한다. 정수 $k \ge 0$과 낱말 $w_0, \dots, w_k$가 있어 $w_0 = w$, $w_k = w'$이고 $0 \le j < k$인 모든 $j$에서 $w_j$에서 이웃한 역글자 쌍을 한 번 지워 $w_{j+1}$을 얻으면, $w$에서 **지우기 $k$번으로** $w'$에 이른다고 한다.

다음이 성립한다. 아래에서 $u$, $v$, $w$, $w'$, $z$는 낱말이고 $a$는 글자이다.

1. (줄인 낱말의 부분과 역)
   - (i) $w$가 줄인 낱말인 것은 정확히 $w = u \frown \langle a, \operatorname{inv}(a) \rangle \frown v$인 $u$, $v$, $a$가 없을 때이다. $\varepsilon$과 길이가 $1$인 낱말은 줄인 낱말이다.
   - (ii) $u \frown z \frown v$가 줄인 낱말이면 $z$도 줄인 낱말이다. 특히 줄인 낱말의 앞부분과 뒷부분은 줄인 낱말이다.
   - (iii) $u$와 $v$가 줄인 낱말이라 하자. $u \frown v$가 줄인 낱말인 것은 정확히 $u = \varepsilon$이거나 $v = \varepsilon$이거나 $v(1) \ne \operatorname{inv}(u(\operatorname{len}(u)))$일 때이다.
   - (iv) $\operatorname{len}(\operatorname{inv}(w)) = \operatorname{len}(w)$, $\operatorname{inv}(\operatorname{inv}(w)) = w$, $\operatorname{inv}(u \frown v) = \operatorname{inv}(v) \frown \operatorname{inv}(u)$이다. $w$가 줄인 낱말인 것은 정확히 $\operatorname{inv}(w)$가 줄인 낱말일 때이다.
2. (글자 붙이기) $u$가 줄인 낱말이면 $u \odot a$도 줄인 낱말이고 $(u \odot a) \odot \operatorname{inv}(a) = u$이다.
3. (줄인 것은 줄인 낱말이다) $\rho(w)$는 줄인 낱말이다. $w$가 줄인 낱말인 것은 정확히 $\rho(w) = w$일 때이다. 따라서 $\rho(\rho(w)) = \rho(w)$이다.
4. (앞에서 먼저 줄이기) $\rho(w \frown v) = \rho(\rho(w) \frown v)$이고, $\rho(w \frown \langle a, \operatorname{inv}(a) \rangle \frown v) = \rho(w \frown v)$이다.
5. (뒤에서 먼저 줄이기) $\rho(u \frown v) = \rho(u \frown \rho(v))$이다. 따라서 $\rho(u \frown v) = \rho(\rho(u) \frown \rho(v))$이다.
6. (지우는 차례와 무관하다)
   - (i) $w$에서 지우기 몇 번으로 $\rho(w)$에 이른다.
   - (ii) $w$에서 지우기 $k$번으로 $w'$에 이르면 $\rho(w') = \rho(w)$이고 $\operatorname{len}(w') = \operatorname{len}(w) - 2k$이다. 특히 $w'$이 줄인 낱말이면 $w' = \rho(w)$이다.
   - (iii) $\operatorname{len}(\rho(w)) \le \operatorname{len}(w)$이고 $\operatorname{len}(w) - \operatorname{len}(\rho(w))$는 짝수이다.
7. (역낱말) $\rho(\operatorname{inv}(w)) = \operatorname{inv}(\rho(w))$이고, $\rho(w \frown \operatorname{inv}(w)) = \varepsilon$, $\rho(\operatorname{inv}(w) \frown w) = \varepsilon$이다.
8. (두 줄인 낱말의 상쇄) $u$와 $v$가 줄인 낱말이면 다음을 만족하는 낱말의 순서쌍 $((u_1, z), v_1)$이 정확히 하나 있다.
   $$
   \begin{gathered}
   u = u_1 \frown z, \\
   v = \operatorname{inv}(z) \frown v_1, \\
   u_1 \frown v_1 \text{은 줄인 낱말}
   \end{gathered}
   $$
   이때 $\rho(u \frown v) = u_1 \frown v_1$이다.
9. (나오는 원소와 부분집합)
   - (i) $w$에 나오는 $S$의 원소 전체의 집합은 유한집합이고 원소의 개수가 $\operatorname{len}(w)$ 이하이다. $s \in S$가 $u \frown v$에 나오는 것은 정확히 $s$가 $u$에 나오거나 $v$에 나올 때이다. $s$가 $\operatorname{inv}(w)$에 나오는 것은 정확히 $s$가 $w$에 나올 때이다. $s$가 $\rho(w)$에 나오면 $s$는 $w$에 나온다.
   - (ii) $S' \subseteq S$라 하자. $S'$ 위의 낱말 전체는 $S$ 위의 낱말 가운데 나오는 원소가 모두 $S'$에 속하는 것 전체와 같다. $S'$ 위의 낱말 $w$에 대하여, $\operatorname{inv}(w)$와 $\rho(w)$, 그리고 $w$가 줄인 낱말인지는 $S'$에서 정하든 $S$에서 정하든 같다.
:::

:::english
Strings, $X^*$, the length $\operatorname{len}$, the empty string $\varepsilon$, $\langle a_1, \dots, a_n \rangle$, concatenation $\frown$, prefixes and "occurs" are as in the entry on strings, and the order of the integers is as in the entry on the well-ordering principle. Let $S$ be a set, possibly empty.

Write $S^{\pm} = S \times \{1, -1\}$ and call its elements **letters** over $S$. A string over $S^{\pm}$, that is, an element of $(S^{\pm})^*$, is a **word** over $S$. The **inverse letter** of $a = (s, \delta)$ is $\operatorname{inv}(a) = (s, -\delta)$; then $\operatorname{inv}(\operatorname{inv}(a)) = a$ and $\operatorname{inv}(a) \ne a$. For a word $w$ of length $n$, the word of length $n$ whose value at $i$ is $\operatorname{inv}(w(n + 1 - i))$ is the **inverse word** $\operatorname{inv}(w)$. An element $s \in S$ **occurs** in $w$ if $(s, 1)$ or $(s, -1)$ occurs in $w$.

A word $v$ is a **suffix** of $w$ if $w = u \frown v$ for some word $u$.

A word $w$ of length $n$ is **reduced** if and only if $w(i + 1) \ne \operatorname{inv}(w(i))$ for all integers $i$ with $1 \le i \le n - 1$.

For a word $u$ and a letter $a$, put $u \odot a = u'$ if $u = u' \frown \langle \operatorname{inv}(a) \rangle$ for some word $u'$ (which is then unique), and $u \odot a = u \frown \langle a \rangle$ otherwise. There is exactly one function $\rho : (S^{\pm})^* \to (S^{\pm})^*$ with $\rho(\varepsilon) = \varepsilon$ and $\rho(w \frown \langle a \rangle) = \rho(w) \odot a$; we call $\rho(w)$ the **reduction** of $w$.

If $w = u \frown \langle a, \operatorname{inv}(a) \rangle \frown v$ and $w' = u \frown v$ for some words $u$, $v$ and a letter $a$, then $w'$ is obtained from $w$ by one **erasure** of an adjacent inverse pair. If there are an integer $k \ge 0$ and words $w_0 = w, \dots, w_k = w'$ each obtained from the previous one by one erasure, then $w$ leads to $w'$ by $k$ erasures.

The following hold, where $u$, $v$, $w$, $w'$, $z$ are words and $a$ is a letter.

(1) (i) $w$ is reduced if and only if there are no $u$, $v$, $a$ with $w = u \frown \langle a, \operatorname{inv}(a) \rangle \frown v$; $\varepsilon$ and words of length $1$ are reduced. (ii) If $u \frown z \frown v$ is reduced, so is $z$; in particular prefixes and suffixes of reduced words are reduced. (iii) For reduced $u$, $v$, the word $u \frown v$ is reduced if and only if $u = \varepsilon$ or $v = \varepsilon$ or $v(1) \ne \operatorname{inv}(u(\operatorname{len}(u)))$. (iv) $\operatorname{len}(\operatorname{inv}(w)) = \operatorname{len}(w)$, $\operatorname{inv}(\operatorname{inv}(w)) = w$, $\operatorname{inv}(u \frown v) = \operatorname{inv}(v) \frown \operatorname{inv}(u)$, and $w$ is reduced if and only if $\operatorname{inv}(w)$ is.

(2) If $u$ is reduced, then $u \odot a$ is reduced and $(u \odot a) \odot \operatorname{inv}(a) = u$.

(3) $\rho(w)$ is reduced, and $w$ is reduced if and only if $\rho(w) = w$. Hence $\rho(\rho(w)) = \rho(w)$.

(4) $\rho(w \frown v) = \rho(\rho(w) \frown v)$ and $\rho(w \frown \langle a, \operatorname{inv}(a) \rangle \frown v) = \rho(w \frown v)$.

(5) $\rho(u \frown v) = \rho(u \frown \rho(v))$. Hence $\rho(u \frown v) = \rho(\rho(u) \frown \rho(v))$.

(6) (i) $w$ leads to $\rho(w)$ by some number of erasures. (ii) If $w$ leads to $w'$ by $k$ erasures, then $\rho(w') = \rho(w)$ and $\operatorname{len}(w') = \operatorname{len}(w) - 2k$; in particular, if $w'$ is reduced, then $w' = \rho(w)$. (iii) $\operatorname{len}(\rho(w)) \le \operatorname{len}(w)$, and $\operatorname{len}(w) - \operatorname{len}(\rho(w))$ is even.

(7) $\rho(\operatorname{inv}(w)) = \operatorname{inv}(\rho(w))$, $\rho(w \frown \operatorname{inv}(w)) = \varepsilon$ and $\rho(\operatorname{inv}(w) \frown w) = \varepsilon$.

(8) If $u$ and $v$ are reduced, there is exactly one $((u_1, z), v_1)$ with $u = u_1 \frown z$, $v = \operatorname{inv}(z) \frown v_1$ and $u_1 \frown v_1$ reduced; then $\rho(u \frown v) = u_1 \frown v_1$.

(9) (i) The set of elements of $S$ occurring in $w$ is finite with at most $\operatorname{len}(w)$ elements. An element $s$ occurs in $u \frown v$ if and only if it occurs in $u$ or in $v$, and it occurs in $\operatorname{inv}(w)$ if and only if it occurs in $w$. If $s$ occurs in $\rho(w)$, it occurs in $w$. (ii) Let $S' \subseteq S$. The words over $S'$ are exactly the words over $S$ in which only elements of $S'$ occur, and for a word $w$ over $S'$ the words $\operatorname{inv}(w)$ and $\rho(w)$, and whether $w$ is reduced, are the same whether defined over $S'$ or over $S$.
:::

## 직관

글자 $(s, 1)$은 "$s$만큼 한 걸음 나아가기", $(s, -1)$은 "그 걸음을 되돌리기"라고 생각하면 됩니다. 낱말은 걸음을 차례로 적은 쪽지입니다. 나아갔다가 곧바로 되돌아온 두 걸음은 하지 않은 것과 같으므로 쪽지에서 지울 수 있고, 더 지울 것이 없는 쪽지가 줄인 낱말입니다.

지울 곳이 여러 군데이면 어디부터 지울지는 마음대로입니다. 그래도 끝에 남는 쪽지가 하나뿐이라는 것이 (6)입니다. 이 사실은 당연해 보이지만 증명이 필요합니다. 증명의 열쇠는 (2)입니다. 줄인 낱말의 맨 끝에 글자를 붙이는 일은 역글자를 붙이면 그대로 되돌려집니다. 그래서 낱말을 앞에서부터 한 글자씩 읽으며 줄여 갈 때, 이웃한 $a$와 $\operatorname{inv}(a)$를 지나고 나면 지나기 전의 상태로 돌아옵니다. 쪽지에서 그 두 글자를 미리 지워도 마지막 상태는 달라지지 않습니다.

(2)의 둘째 식에서 $u$가 줄인 낱말이라는 가정은 $u$의 끝 글자를 뗀 경우에 쓰입니다. 떼고 난 낱말의 끝이 다시 $a$이면 $\operatorname{inv}(a)$를 붙일 때 한 글자가 더 떨어져 나가 $u$로 돌아오지 못하는데, 줄인 낱말에서는 그런 일이 없습니다.

## 성질의 증명

:::proof
"기호열의 ($n$)"은 [[string-of-symbols|기호열]]의 번호이다. $\operatorname{inv}(a) = b$인 것은 정확히 $a = \operatorname{inv}(b)$일 때라는 것을 되풀이해 쓴다.

**(1)의 증명.** (i) $w = u \frown \langle a, \operatorname{inv}(a) \rangle \frown v$이면 $i = \operatorname{len}(u) + 1$에서 $w(i) = a$, $w(i + 1) = \operatorname{inv}(a)$이므로 $w$는 줄인 낱말이 아니다. 거꾸로 $w$가 줄인 낱말이 아니면 $w(i + 1) = \operatorname{inv}(w(i))$인 $1 \le i \le n - 1$이 있다($n = \operatorname{len}(w)$). $u$를 $w$의 길이 $i - 1$인 앞부분으로, $v$를 $1 \le j \le n - i - 1$에서의 값이 $w(i + 1 + j)$인 낱말로, $a = w(i)$로 두면 기호열의 (1)에 의해 $w = u \frown \langle a, \operatorname{inv}(a) \rangle \frown v$이다. 길이가 $1$ 이하이면 $1 \le i \le n - 1$인 $i$가 없다.

(ii) $z$에서 이웃한 두 글자는 $u \frown z \frown v$에서도 이웃한 두 글자이다. $u = \varepsilon$인 경우가 앞부분, $v = \varepsilon$인 경우가 뒷부분이다.

(iii) $u \frown v$에서 이웃한 두 글자는 $u$에서 이웃한 두 글자이거나, $v$에서 이웃한 두 글자이거나, $u$와 $v$가 모두 $\varepsilon$이 아닐 때 $u$의 끝 글자 $u(\operatorname{len}(u))$와 $v$의 첫 글자 $v(1)$이다. 앞의 두 종류는 $u$와 $v$가 줄인 낱말이므로 서로 역이 아니다.

(iv) 길이는 정의에 있다. $n = \operatorname{len}(w)$이면 $\operatorname{inv}(\operatorname{inv}(w))$의 $i$에서의 값은 $\operatorname{inv}(\operatorname{inv}(w(n + 1 - (n + 1 - i)))) = w(i)$이다. $n = \operatorname{len}(u)$, $m = \operatorname{len}(v)$라 하자. $\operatorname{inv}(u \frown v)$의 $i$에서의 값은 $(u \frown v)(n + m + 1 - i)$의 역글자이다. $1 \le i \le m$이면 이것은 $\operatorname{inv}(v(m + 1 - i))$이고, $i = m + j$이고 $1 \le j \le n$이면 $\operatorname{inv}(u(n + 1 - j))$이다. 이것은 $\operatorname{inv}(v) \frown \operatorname{inv}(u)$의 값과 같다. $w$가 줄인 낱말이 아니면 (i)에 의해 $w = u \frown \langle a, \operatorname{inv}(a) \rangle \frown v$로 쓸 수 있고, 방금 보인 것과 $\operatorname{inv}(\langle a, \operatorname{inv}(a) \rangle) = \langle a, \operatorname{inv}(a) \rangle$에 의해
$$
\begin{aligned}
&\operatorname{inv}(u \frown \langle a, \operatorname{inv}(a) \rangle \frown v) \\
&\quad = \operatorname{inv}(v) \frown \langle a, \operatorname{inv}(a) \rangle \\
&\qquad\quad \frown \operatorname{inv}(u)
\end{aligned}
$$
이므로(이 식을 $(\ast)$라 하자) $\operatorname{inv}(w)$도 줄인 낱말이 아니다. $\operatorname{inv}(\operatorname{inv}(w)) = w$이므로, 이것을 $\operatorname{inv}(w)$에 쓰면 역도 성립한다.

**(2)의 증명.** $u = u' \frown \langle \operatorname{inv}(a) \rangle$인 경우: $u \odot a = u'$은 (1)의 (ii)에 의해 줄인 낱말이다. $u'$의 끝 글자가 $a$이면 $u = u'' \frown \langle a, \operatorname{inv}(a) \rangle$ 꼴이 되어 (1)의 (i)에 어긋난다. 그러므로 $u' = u'' \frown \langle a \rangle$인 $u''$은 없다. $a = \operatorname{inv}(\operatorname{inv}(a))$이므로 글자 $\operatorname{inv}(a)$를 붙이는 정의에 의해 $u' \odot \operatorname{inv}(a) = u' \frown \langle \operatorname{inv}(a) \rangle = u$이다.

그런 $u'$이 없는 경우: $u = \varepsilon$이거나 $u$의 끝 글자가 $\operatorname{inv}(a)$가 아니다. 뒤의 경우 $a \ne \operatorname{inv}(u(\operatorname{len}(u)))$이므로, 어느 경우든 (1)의 (iii)에 의해 $u \odot a = u \frown \langle a \rangle$는 줄인 낱말이다. 그 끝 글자가 $a = \operatorname{inv}(\operatorname{inv}(a))$이므로 $(u \odot a) \odot \operatorname{inv}(a) = u$이다.

**(3)의 증명.** $\varepsilon$은 줄인 낱말이고 (2)에 의해 $\rho(w)$가 줄인 낱말이면 $\rho(w \frown \langle a \rangle) = \rho(w) \odot a$도 그러하므로, 길이에 대한 귀납법으로 $\rho(w)$는 늘 줄인 낱말이다. $w$가 줄인 낱말이면 $\rho(w) = w$임을 $\operatorname{len}(w)$에 대한 귀납법으로 보인다. $w = \varepsilon$이면 정의이다. $w = w_1 \frown \langle a \rangle$가 줄인 낱말이면 (1)의 (ii)에 의해 $w_1$도 줄인 낱말이므로 $\rho(w_1) = w_1$이다. (1)의 (i)에 의해 $w_1$의 끝 글자는 $\operatorname{inv}(a)$가 아니므로 $\rho(w) = w_1 \odot a = w_1 \frown \langle a \rangle = w$이다. 거꾸로 $\rho(w) = w$이면 $w$는 줄인 낱말이다. 마지막 문장은 줄인 낱말 $\rho(w)$에 이것을 쓴 것이다.

**(4)의 증명.** 첫 식을 $\operatorname{len}(v)$에 대한 귀납법으로 보인다. $v = \varepsilon$이면 (3)의 마지막 식이다. $v = v_1 \frown \langle a \rangle$이면
$$
\begin{aligned}
\rho(w \frown v) &= \rho(w \frown v_1) \odot a \\
&= \rho(\rho(w) \frown v_1) \odot a \\
&= \rho(\rho(w) \frown v)
\end{aligned}
$$
이다. 둘째 식: $\rho(w)$는 줄인 낱말이므로 (2)에 의해
$$
\begin{aligned}
&\rho(w \frown \langle a, \operatorname{inv}(a) \rangle) \\
&\quad = (\rho(w) \odot a) \odot \operatorname{inv}(a) \\
&\quad = \rho(w)
\end{aligned}
$$
이다. 첫 식을 두 번 써서
$$
\begin{aligned}
&\rho(w \frown \langle a, \operatorname{inv}(a) \rangle \frown v) \\
&\quad = \rho(\rho(w \frown \langle a, \operatorname{inv}(a) \rangle) \frown v) \\
&\quad = \rho(\rho(w) \frown v) \\
&\quad = \rho(w \frown v)
\end{aligned}
$$
를 얻는다.

**(5)의 증명.** $u$를 고정하고 $\operatorname{len}(v)$에 대한 귀납법으로 보인다. $v = \varepsilon$이면 $\rho(v) = \varepsilon$이므로 양변이 같다. $v = v_1 \frown \langle a \rangle$라 하고 $v_1$에서 성립한다고 하자. 그러면
$$
\begin{aligned}
\rho(u \frown v) &= \rho(u \frown v_1) \odot a \\
&= \rho(u \frown \rho(v_1)) \odot a
\end{aligned}
$$
이다. $\rho(v_1) = z \frown \langle \operatorname{inv}(a) \rangle$인 낱말 $z$가 있으면 $\rho(v) = \rho(v_1) \odot a = z$이고, $\rho(u \frown z)$는 줄인 낱말이므로 (2)를 글자 $\operatorname{inv}(a)$에 쓰면
$$
\begin{aligned}
&\rho(u \frown v) \\
&\quad = \rho(u \frown z \frown \langle \operatorname{inv}(a) \rangle) \odot a \\
&\quad = (\rho(u \frown z) \odot \operatorname{inv}(a)) \odot a \\
&\quad = \rho(u \frown z) \\
&\quad = \rho(u \frown \rho(v))
\end{aligned}
$$
이다. 그런 $z$가 없으면 $\rho(v) = \rho(v_1) \frown \langle a \rangle$이고
$$
\begin{aligned}
\rho(u \frown v) &= \rho(u \frown \rho(v_1) \frown \langle a \rangle) \\
&= \rho(u \frown \rho(v))
\end{aligned}
$$
이다. 둘째 문장은 $\rho(u \frown \rho(v))$에 (4)의 첫 식을 쓴 것이다.

**(6)의 증명.** (i) $\operatorname{len}(w)$에 대한 귀납법으로 보인다. $w = \varepsilon$이면 $0$번으로 이른다. $w = w_1 \frown \langle a \rangle$이고 $w_1$에서 지우기 $k$번으로 $\rho(w_1)$에 이른다고 하자. 지나는 낱말마다 뒤에 $\langle a \rangle$를 이어 붙여도 한 번 지우는 관계는 그대로이므로 $w$에서 지우기 $k$번으로 $\rho(w_1) \frown \langle a \rangle$에 이른다. $\rho(w_1) = z \frown \langle \operatorname{inv}(a) \rangle$ 꼴이 아니면 이것이 $\rho(w)$이다. 그런 꼴이면 $\rho(w_1) \frown \langle a \rangle = z \frown \langle b, \operatorname{inv}(b) \rangle$이고($b = \operatorname{inv}(a)$), 한 번 더 지우면 $z = \rho(w)$이다.

(ii) 한 번 지우면 (4)의 둘째 식에 의해 줄인 것은 그대로이고, 길이는 기호열의 (3)의 (i)에 의해 $2$만큼 줄어든다. $k$에 대한 귀납법으로 결론을 얻는다. $w'$이 줄인 낱말이면 (3)에 의해 $w' = \rho(w') = \rho(w)$이다.

(iii) (i)의 지우기의 횟수를 $k \ge 0$이라 하면 (ii)에 의해 $\operatorname{len}(w) - \operatorname{len}(\rho(w)) = 2k$이다.

**(7)의 증명.** $(\ast)$에 의해 $w$에서 한 번 지워 $w'$을 얻으면 $\operatorname{inv}(w)$에서 한 번 지워 $\operatorname{inv}(w')$을 얻는다. 따라서 (6)의 (i)에 의해 $\operatorname{inv}(w)$에서 지우기 몇 번으로 $\operatorname{inv}(\rho(w))$에 이르고, 이것은 (3)과 (1)의 (iv)에 의해 줄인 낱말이므로 (6)의 (ii)에 의해 $\rho(\operatorname{inv}(w))$이다.

$\rho(w \frown \operatorname{inv}(w)) = \varepsilon$을 $\operatorname{len}(w)$에 대한 귀납법으로 보인다. $w = \varepsilon$이면 분명하다. $w = w_1 \frown \langle a \rangle$이면 (1)의 (iv)에 의해 $w \frown \operatorname{inv}(w) = w_1 \frown \langle a, \operatorname{inv}(a) \rangle \frown \operatorname{inv}(w_1)$이므로, (4)의 둘째 식에 의해 $\rho(w \frown \operatorname{inv}(w)) = \rho(w_1 \frown \operatorname{inv}(w_1)) = \varepsilon$이다. $w$ 자리에 $\operatorname{inv}(w)$를 넣으면 마지막 식이다.

**(8)의 증명.** 존재: 정수 $k \ge 0$ 가운데, $u$의 길이 $k$인 뒷부분 $z$가 있고 $\operatorname{inv}(z)$가 $v$의 앞부분인 것 전체의 집합을 $K$라 하자. $z = \varepsilon$이 있으므로 $0 \in K$이고, $K$의 원소는 $\operatorname{len}(u)$ 이하이다. [[well-ordering-principle|정렬 원리]]의 4에 의해 $K$의 최대 원소 $k$가 있다. 그 $z$에 대해 $u = u_1 \frown z$, $v = \operatorname{inv}(z) \frown v_1$로 쓰자. (1)의 (ii)에 의해 $u_1$과 $v_1$은 줄인 낱말이다. $u_1 \frown v_1$이 줄인 낱말이 아니면 (1)의 (iii)에 의해 $u_1 = u_2 \frown \langle a \rangle$이고 $v_1 = \langle \operatorname{inv}(a) \rangle \frown v_2$인 글자 $a$와 낱말 $u_2$, $v_2$가 있다. 그러면 $u$의 뒷부분 $\langle a \rangle \frown z$의 역낱말 $\operatorname{inv}(z) \frown \langle \operatorname{inv}(a) \rangle$가 $v$의 앞부분이므로 $k + 1 \in K$가 되어 $k$가 최대라는 것에 어긋난다.

줄인 것: $((u_1, z), v_1)$이 세 조건을 만족하면 (4), (7), (3)에 의해
$$
\begin{aligned}
&\rho(u_1 \frown z \frown \operatorname{inv}(z) \frown v_1) \\
&\quad = \rho(\rho(u_1 \frown z \frown \operatorname{inv}(z)) \\
&\qquad\qquad \frown v_1), \\
&\rho(u_1 \frown z \frown \operatorname{inv}(z)) \\
&\quad = \rho(u_1 \frown \rho(z \frown \operatorname{inv}(z))) \\
&\quad = \rho(u_1)
\end{aligned}
$$
이다(둘째 식의 첫 등호는 (5)이다). 따라서 $\rho(u \frown v) = \rho(\rho(u_1) \frown v_1) = \rho(u_1 \frown v_1) = u_1 \frown v_1$이다.

유일성: 이때 $\operatorname{len}(\rho(u \frown v)) = \operatorname{len}(u) + \operatorname{len}(v) - 2\operatorname{len}(z)$이므로 $\operatorname{len}(z)$는 $u$와 $v$로 정해진다. $u_1$은 $u$의 길이 $\operatorname{len}(u) - \operatorname{len}(z)$인 앞부분이므로 기호열의 (5)의 (i)에 의해 하나로 정해지고, 기호열의 (3)의 (iv)에 의해 $z$와 $v_1$도 그러하다.

**(9)의 증명.** (i) $w$에 나오는 글자 전체의 집합은 기호열의 (6)에 의해 원소가 $\operatorname{len}(w)$개 이하인 유한집합이고, $w$에 나오는 $S$의 원소 전체는 첫째 성분을 주는 함수 $S^{\pm} \to S$에 의한 이 집합의 [[image-and-preimage|상]]이므로, [[image-of-finite-set|유한집합의 상]]의 1에 의해 유한집합이고 개수도 $\operatorname{len}(w)$ 이하이다. $u \frown v$에 대한 문장은 기호열의 (6)이고, $\operatorname{inv}$에 대한 문장은 역낱말의 정의이다. $u \frown \langle a, \operatorname{inv}(a) \rangle \frown v$에서 한 번 지워 얻은 $u \frown v$에 나오는 원소는 지우기 전의 낱말에도 나오므로, (6)의 (i)에 의해 $\rho(w)$에 나오는 원소는 $w$에 나온다.

(ii) $S'^{\pm} = S' \times \{1, -1\} \subseteq S^{\pm}$이므로 첫 문장은 기호열의 (9)이다. 역글자와 이어 붙이기가 두 집합에서 같으므로 $\operatorname{inv}(w)$와 줄인 낱말이라는 조건이 같다. $S'$ 위의 낱말 $u$와 $S'$ 위의 글자 $a$에 대하여 $u = u' \frown \langle \operatorname{inv}(a) \rangle$인 $S$ 위의 낱말 $u'$은 첫 문장에 의해 $S'$ 위의 낱말이므로 $u \odot a$도 두 집합에서 같다. 따라서 $S$에서 정한 $\rho$를 $S'$ 위의 낱말로 제한한 것은 $S'$에서 $\rho$를 정하는 재귀식을 만족하고, 기호열의 (7)의 유일성에 의해 $S'$에서 정한 $\rho$와 같다. $\blacksquare$
:::

## 예시와 반례

:::example[세 군데에서 지울 수 있는 낱말]
$S = \{x, y\}$, $x \ne y$라 하고 글자를 $a = (x, 1)$, $\bar{a} = (x, -1)$, $b = (y, 1)$, $\bar{b} = (y, -1)$로 줄여 씁시다. $w = \langle a, \bar{a}, a, b, \bar{b} \rangle$에서 지울 수 있는 곳은 첫째와 둘째, 둘째와 셋째, 넷째와 다섯째 글자의 세 군데입니다. 첫째 곳이나 둘째 곳을 지우면 모두 $\langle a, b, \bar{b} \rangle$가 되고, 한 번 더 지우면 $\langle a \rangle$입니다. 넷째와 다섯째를 먼저 지우면 $\langle a, \bar{a}, a \rangle$가 되고 다시 $\langle a \rangle$에 이릅니다. 재귀로 계산하면 $\varepsilon$에서 시작해 차례로 $\langle a \rangle$, $\varepsilon$, $\langle a \rangle$, $\langle a, b \rangle$, $\langle a \rangle$가 되므로 $\rho(w) = \langle a \rangle$입니다. 길이는 $5$에서 $1$로, 짝수인 $4$만큼 줄었습니다.
:::

:::example[두 줄인 낱말을 이어 붙일 때의 상쇄]
같은 글자로 $u = \langle b, a, a \rangle$, $v = \langle \bar{a}, \bar{a}, b \rangle$라 합시다. 둘 다 줄인 낱말입니다. (8)에서 $z = \langle a, a \rangle$, $\operatorname{inv}(z) = \langle \bar{a}, \bar{a} \rangle$, $u_1 = \langle b \rangle$, $v_1 = \langle b \rangle$이고 $\rho(u \frown v) = \langle b, b \rangle$입니다. $v$의 끝 글자를 $\bar{b}$로 바꾸면 $z = u$, $u_1 = v_1 = \varepsilon$이 되어 모두 지워집니다. 이때 $v = \operatorname{inv}(u)$입니다.
:::

:::example[빈 집합과 원소가 하나인 집합 위의 낱말]
$S = \emptyset$이면 글자가 없으므로 낱말은 $\varepsilon$ 하나이고 그것은 줄인 낱말입니다. $S = \{x\}$이면 글자는 $a = (x, 1)$과 $\bar{a} = (x, -1)$의 둘이고, 줄인 낱말에서는 이웃한 두 글자가 서로 역이 아니므로 같습니다. 그래서 줄인 낱말은 $a$만 늘어놓은 것과 $\bar{a}$만 늘어놓은 것(그리고 $\varepsilon$)입니다.
:::

:::counterexample[줄인 낱말이 아닌 u 에 글자를 붙이면 되돌아오지 않을 수 있다]
(2)에서 $u$가 줄인 낱말이라는 가정을 빼면 결론이 깨지는 예가 있습니다. $u = \langle a, \bar{a} \rangle$에 글자 $a$를 붙이면, $u$의 끝 글자가 $\bar{a} = \operatorname{inv}(a)$이므로 $u \odot a = \langle a \rangle$입니다. 여기에 $\operatorname{inv}(a) = \bar{a}$를 붙이면 끝 글자 $a$가 떨어져 $\varepsilon$이 되고, 이것은 $u$가 아닙니다.
:::

:::counterexample[두 줄인 낱말을 이어 붙인 것이 줄인 낱말이 아닌 경우]
$\langle a \rangle$와 $\langle \bar{a}, b \rangle$는 줄인 낱말이지만 이어 붙인 $\langle a, \bar{a}, b \rangle$는 줄인 낱말이 아닙니다. (1)의 (iii)의 말로 하면 뒤 낱말의 첫 글자가 앞 낱말의 끝 글자의 역글자입니다.
:::

## 확인 질문

:::check[$\rho(w) = \varepsilon$이면 $\operatorname{len}(w)$는 짝수인가? 거꾸로 $\operatorname{len}(w)$가 짝수이면 $\rho(w) = \varepsilon$인가?]
앞의 것은 그렇습니다. (6)의 (iii)에 의해 $\operatorname{len}(w) - \operatorname{len}(\varepsilon) = \operatorname{len}(w)$가 짝수입니다. 뒤의 것은 그렇지 않을 수 있습니다. $s \in S$이면 $\langle (s, 1), (s, 1) \rangle$은 길이가 $2$인 줄인 낱말이고 (3)에 의해 줄인 것이 자기 자신입니다. $S = \emptyset$이면 낱말이 $\varepsilon$뿐이므로 뒤의 것도 성립합니다.
:::

:::check[$\rho(u \frown v) = \varepsilon$이면 $\rho(v) = \operatorname{inv}(\rho(u))$인가?]
그렇습니다. (4), (5), (7)을 쓰면
$$
\begin{aligned}
\rho(v) &= \rho(\operatorname{inv}(u) \frown u \frown v) \\
&= \rho(\operatorname{inv}(u) \frown \rho(u \frown v)) \\
&= \rho(\operatorname{inv}(u))
\end{aligned}
$$
입니다. 첫 등호는 $\rho(\operatorname{inv}(u) \frown u) = \varepsilon$과 (4)의 첫 식에서, 둘째 등호는 (5)에서 나옵니다. 마지막 낱말은 (7)에 의해 $\operatorname{inv}(\rho(u))$입니다.
:::
